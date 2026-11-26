"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Share2 } from "lucide-react";
import { track } from "@/lib/analytics";

type ConceptCardProps = { idea: string | null; name: string; onNameChange: (value: string) => void };

export function drawCard(canvas: HTMLCanvasElement, name: string, idea: string | null) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const width = 1080;
  const height = 1350;
  canvas.width = width;
  canvas.height = height;

  const background = context.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, "#11110f");
  background.addColorStop(1, "#080909");
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);

  context.strokeStyle = "rgba(255, 228, 77, .14)";
  context.lineWidth = 1;
  for (let x = 45; x < width; x += 64) {
    context.beginPath(); context.moveTo(x, 0); context.lineTo(x, height); context.stroke();
  }
  for (let y = 45; y < height; y += 64) {
    context.beginPath(); context.moveTo(0, y); context.lineTo(width, y); context.stroke();
  }
  context.strokeStyle = "rgba(255, 228, 77, .42)";
  context.strokeRect(42, 42, width - 84, height - 84);

  context.font = "600 29px Arial, sans-serif";
  context.fillStyle = "#f5f5f0";
  context.fillText("zappd", 76, 108);
  const wordWidth = context.measureText("zappd").width;
  context.fillStyle = "#ffe44d";
  context.fillText(".", 76 + wordWidth, 108);
  context.font = "15px monospace";
  context.fillStyle = "#aaa89c";
  context.textAlign = "right";
  context.fillText("ZAPPD / FUTURE BUILDER", width - 78, 105);
  context.textAlign = "left";

  context.strokeStyle = "rgba(245,245,240,.18)";
  context.beginPath(); context.moveTo(76, 140); context.lineTo(width - 76, 140); context.stroke();

  context.font = "18px monospace";
  context.fillStyle = "#ffe44d";
  context.fillText("MY FUTURE ROBOT", 78, 208);

  const glow = context.createRadialGradient(540, 420, 20, 540, 420, 280);
  glow.addColorStop(0, "rgba(255,228,77,.12)");
  glow.addColorStop(1, "rgba(255,228,77,0)");
  context.fillStyle = glow;
  context.fillRect(230, 190, 620, 470);

  context.save();
  context.translate(540, 410);
  context.strokeStyle = "#d8d8d0";
  context.lineWidth = 18;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.beginPath(); context.moveTo(-70, 155); context.lineTo(-25, 45); context.lineTo(35, -65); context.lineTo(95, -115); context.stroke();
  context.lineWidth = 34;
  context.strokeStyle = "#777d79";
  context.beginPath(); context.moveTo(-105, 177); context.lineTo(18, 177); context.stroke();
  context.strokeStyle = "#d8d8d0";
  context.lineWidth = 13;
  context.beginPath(); context.moveTo(94, -115); context.lineTo(150, -130); context.moveTo(94, -115); context.lineTo(123, -72); context.stroke();
  for (const [x, y] of [[-70, 155], [-25, 45], [35, -65], [95, -115]]) {
    context.beginPath(); context.arc(x, y, 24, 0, Math.PI * 2); context.fillStyle = "#232827"; context.fill(); context.strokeStyle = "#ffe44d"; context.lineWidth = 3; context.stroke();
  }
  context.restore();

  context.font = "14px monospace";
  context.fillStyle = "#ffe44d";
  context.fillText("IDEA / 001", 78, 650);
  context.strokeStyle = "rgba(245,245,240,.18)";
  context.beginPath(); context.moveTo(78, 682); context.lineTo(width - 78, 682); context.stroke();

  context.font = "700 60px Arial, sans-serif";
  context.fillStyle = "#f5f5f0";
  const title = (name.trim() || (idea ? "My Future Robot" : "Future Robot Builder")).toUpperCase();
  const maxTitleWidth = width - 156;
  let titleSize = 60;
  while (context.measureText(title).width > maxTitleWidth && titleSize > 34) {
    titleSize -= 2;
    context.font = `700 ${titleSize}px Arial, sans-serif`;
  }
  context.fillText(title, 78, 772, maxTitleWidth);

  context.fillStyle = "#b8b9b1";
  const description = idea || "An idea waiting to be built.";
  let descriptionSize = 28;
  let descriptionLines: string[] = [];
  do {
    context.font = `${descriptionSize}px Arial, sans-serif`;
    descriptionLines = [];
    let line = "";
    for (const character of description) {
      if (character === "\n" || (line && context.measureText(line + character).width > maxTitleWidth)) {
        descriptionLines.push(line.trimEnd());
        line = character === "\n" ? "" : character;
      } else {
        line += character;
      }
    }
    if (line) descriptionLines.push(line.trimEnd());
    if (descriptionLines.length * descriptionSize * 1.45 <= 185) break;
    descriptionSize -= 1;
  } while (descriptionSize > 12);
  descriptionLines.forEach((line, index) => {
    context.fillText(line, 78, 834 + index * descriptionSize * 1.45, maxTitleWidth);
  });

  context.font = "15px monospace";
  context.fillStyle = "#999a92";
  context.fillText("AN IDEA WAITING TO BE BUILT", 78, 1066);
  context.fillStyle = "#f5f5f0";
  context.font = "600 35px Arial, sans-serif";
  context.fillText("From prompt to robot.", 78, 1184);
  context.fillStyle = "#ffe44d";
  context.font = "17px monospace";
  context.fillText("joinzappd.com", 78, 1236);
  context.textAlign = "right";
  context.fillStyle = "#75766f";
  context.fillText("PRE-LAUNCH CONCEPT", width - 78, 1236);
  context.textAlign = "left";
}

export function canvasBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("The image could not be created. Try downloading again.")), "image/png"));
}

export function ConceptCard({ idea, name, onNameChange }: ConceptCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (canvasRef.current) drawCard(canvasRef.current, name, idea);
  }, [idea, name]);

  useEffect(() => track("robot_card_created"), []);

  async function download() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const blob = await canvasBlob(canvas);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "zappd-future-robot.png";
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
      setFeedback("Your 1080 × 1350 card is ready.");
      track("card_downloaded");
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "The card could not be downloaded.");
    }
  }

  async function share() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const blob = await canvasBlob(canvas);
      const file = new File([blob], "zappd-future-robot.png", { type: "image/png" });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ title: "My future robot", text: "An idea waiting to be built.", files: [file] });
        setFeedback("Your concept card was shared.");
        track("card_shared");
        return;
      }
      await navigator.clipboard.writeText(process.env.NEXT_PUBLIC_SITE_URL || window.location.origin);
      setFeedback("Link copied. Download your card to share the image.");
      track("share_link_copied");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setFeedback("Sharing is unavailable here. Download the card or copy the site link from your browser.");
    }
  }

  return (
    <section className="card-editor" aria-labelledby="card-title">
      <div className="card-editor-copy">
        <div className="micro-label"><span className="status-dot"/> CONCEPT CARD / 01</div>
        <h3 id="card-title">A future worth building.</h3>
        <label className="field-label" htmlFor="robot-name">NAME YOUR ROBOT</label>
        <input id="robot-name" className="text-input name-input" value={name} maxLength={48} onChange={(event) => onNameChange(event.target.value)} placeholder={idea ? "e.g. BRICKBOT-01" : "Future Robot Builder"} />
        <div className="card-actions">
          <button type="button" className="button button-primary" onClick={download}><Download size={16}/> Download PNG</button>
          <button type="button" className="button button-secondary" onClick={share}><Share2 size={16}/> Share</button>
        </div>
        <p className="share-feedback" aria-live="polite">{feedback || "1080 × 1350 · Ready to share"}</p>
      </div>
      <canvas ref={canvasRef} className="share-canvas" role="img" aria-label={`${name || (idea ? "My Future Robot" : "Future Robot Builder")}. ${idea || "An idea waiting to be built."}`} />
    </section>
  );
}
