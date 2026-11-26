"use client";

import dynamic from "next/dynamic";
import { RotateCcw, ScanLine } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Component, type ReactNode, useEffect, useRef, useState } from "react";
import { robotParts, type RobotPartId } from "@/lib/robot-parts";
import type { AnalyticsEvent } from "@/lib/analytics";

class ViewerBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFailure();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const InteractiveCanvas = dynamic(
  () => import("@/components/RobotCanvas").then((module) => module.RobotCanvas),
  { ssr: false, loading: () => null },
);

function RobotFallback() {
  return (
    <div className="robot-fallback" role="img" aria-label="Static illustration of an articulated robotic arm">
      <svg viewBox="0 0 500 480" aria-hidden="true">
        <defs>
          <linearGradient id="arm-metal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f4f2e9"/><stop offset=".47" stopColor="#a4aaa5"/><stop offset="1" stopColor="#424948"/></linearGradient>
          <filter id="soft-glow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <ellipse cx="250" cy="410" rx="140" ry="24" fill="#ffe44d" opacity=".08" filter="url(#soft-glow)"/>
        <path d="M165 395h174l-20 22H183z" fill="url(#arm-metal)" stroke="#565a56" strokeWidth="2"/>
        <path d="M198 376 221 271l43 8-21 105z" fill="url(#arm-metal)" stroke="#777a76" strokeWidth="2"/>
        <path d="m239 272 41-112 37 16-39 112z" fill="url(#arm-metal)" stroke="#777a76" strokeWidth="2"/>
        <path d="m301 172 18-9 32 12-6 27-20 12z" fill="#3c4241" stroke="#b1b5ab" strokeWidth="3"/>
        <circle cx="222" cy="276" r="27" fill="#313838" stroke="#d1d2c9" strokeWidth="5"/>
        <circle cx="300" cy="170" r="23" fill="#313838" stroke="#d1d2c9" strokeWidth="5"/>
        <circle cx="222" cy="276" r="8" fill="#ffe44d"/><circle cx="300" cy="170" r="7" fill="#ffe44d"/>
        <path d="m336 201 8 36-11 20-8-26m22-28 9 32-11 19-8-25" fill="none" stroke="#eeeae1" strokeWidth="9" strokeLinecap="round"/>
        <path d="M125 425h252" stroke="#ffe44d" strokeOpacity=".42"/>
      </svg>
      <span className="fallback-note"><ScanLine size={14}/> STATIC MODEL VIEW</span>
    </div>
  );
}

export function RobotViewport({ onAnalytics }: { onAnalytics: (event: AnalyticsEvent) => void }) {
  const viewerRef = useRef<HTMLElement>(null);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [touchDevice, setTouchDevice] = useState(false);
  const [touchControls, setTouchControls] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [selectedPart, setSelectedPart] = useState<RobotPartId | null>(null);
  const [hoveredPart, setHoveredPart] = useState<RobotPartId | null>(null);
  const [userInteracted, setUserInteracted] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let active = true;
    const detection = window.setTimeout(() => {
      try {
        const canvas = document.createElement("canvas");
        if (active) setWebgl(Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")));
      } catch {
        if (active) setWebgl(false);
      }
    }, 0);
    const pointer = window.matchMedia("(pointer: coarse)");
    const updateTouchDevice = () => setTouchDevice(pointer.matches || navigator.maxTouchPoints > 0);
    const touchDetection = window.setTimeout(updateTouchDevice, 0);
    pointer.addEventListener?.("change", updateTouchDevice);
    return () => {
      active = false;
      window.clearTimeout(detection);
      window.clearTimeout(touchDetection);
      pointer.removeEventListener?.("change", updateTouchDevice);
    };
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || webgl !== true) return;
    if (typeof IntersectionObserver === "undefined") {
      const fallbackTimer = window.setTimeout(() => {
        setInView(true);
        setHasBeenVisible(true);
      }, 0);
      return () => window.clearTimeout(fallbackTimer);
    }
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      setInView(visible);
      if (visible) setHasBeenVisible(true);
    }, { rootMargin: "120px" });
    observer.observe(viewer);
    return () => observer.disconnect();
  }, [webgl]);

  useEffect(() => {
    const updateVisibility = () => setPageVisible(document.visibilityState === "visible");
    const visibilityTimer = window.setTimeout(updateVisibility, 0);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      window.clearTimeout(visibilityTimer);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  const controlsEnabled = !touchDevice || touchControls;
  const modelActive = inView && pageVisible;
  const autoRotate = modelActive && controlsEnabled && !userInteracted && !reducedMotion;
  const displayedPart = hoveredPart ?? selectedPart;

  function selectPart(part: RobotPartId) {
    setSelectedPart(part);
    onAnalytics("component_explored");
  }

  return (
    <section ref={viewerRef} className="viewer" aria-labelledby="viewer-heading">
      <div className="viewer-heading">
        <div><span className="micro-label"><span className="status-dot"/> INTERACTIVE CONCEPT PREVIEW</span><h2 id="viewer-heading">Articulated robotic arm</h2></div>
        <span className="model-note">Example model · Not AI-generated from your prompt</span>
      </div>
      <div className="viewer-stage">
        {webgl !== false && <div className={`viewer-canvas ${controlsEnabled ? "controls-enabled" : ""}`} aria-hidden="true">
          {hasBeenVisible && <ViewerBoundary onFailure={() => setWebgl(false)}><InteractiveCanvas
            wireframe={wireframe}
            selectedPart={hoveredPart ?? selectedPart}
            onSelectPart={selectPart}
            onHoverPart={setHoveredPart}
            onInteraction={() => {
              if (!userInteracted) onAnalytics("model_interaction_started");
              setUserInteracted(true);
            }}
            controlsEnabled={controlsEnabled && modelActive}
            autoRotate={autoRotate}
            mobile={touchDevice}
            resetVersion={resetVersion}
            onReady={() => setCanvasReady(true)}
          /></ViewerBoundary>}
        </div>}
        {(webgl !== true || !canvasReady) && <RobotFallback/>}
        {(webgl === null || (webgl === true && !canvasReady)) && <span className="viewer-loading" aria-live="polite">Loading interactive preview…</span>}
        {webgl === false && <p className="fallback-message">Interactive controls are unavailable in this browser. The static example model is shown.</p>}
      </div>
      {webgl === true && <div className="viewer-toolbar" aria-label="Model controls">
        <p className="viewer-hint">{touchDevice ? "Touch controls stay off until enabled." : "Drag to orbit · Scroll to zoom"}</p>
        {touchDevice && <button className="tool-button" type="button" aria-pressed={touchControls} onClick={() => setTouchControls((enabled) => !enabled)}>{touchControls ? "Exit 3D controls" : "Enable 3D controls"}</button>}
        <button className={`tool-button ${wireframe ? "active" : ""}`} type="button" onClick={() => { if (!wireframe) onAnalytics("wireframe_activated"); setWireframe((enabled) => !enabled); }} aria-pressed={wireframe}>{wireframe ? "WIREFRAME" : "SOLID"}</button>
        <button className="tool-button reset-view" type="button" onClick={() => { setWireframe(false); setSelectedPart(null); setUserInteracted(false); setCanvasReady(false); setResetVersion((version) => version + 1); }} aria-label="Reset model view"><RotateCcw size={15}/><span>Reset</span></button>
      </div>}
      {webgl === true && <div className="part-explorer">
        <div className="part-choices" role="group" aria-label="Explore robotic arm components">
          {robotParts.map((part) => <button key={part.id} type="button" className={`part-choice ${displayedPart === part.id ? "active" : ""}`} aria-pressed={selectedPart === part.id} onFocus={() => setHoveredPart(part.id)} onBlur={() => setHoveredPart(null)} onClick={() => selectPart(part.id)}>{part.label}</button>)}
        </div>
        <div className="part-description" aria-live="polite">
          {displayedPart ? <><strong>{robotParts.find((part) => part.id === displayedPart)?.label}</strong><p>{robotParts.find((part) => part.id === displayedPart)?.description}</p></> : <p>Choose a component to learn what it does.</p>}
        </div>
      </div>}
    </section>
  );
}
