"use client";

import { useEffect, useReducer, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, MoveUpRight, X } from "lucide-react";
import { ConceptCard } from "@/components/ConceptCard";
import { RobotViewport } from "@/components/RobotViewport";
import { initialExperienceState, experienceReducer } from "@/lib/experience-state";
import { signupResultSchema } from "@/lib/waitlist-contract";
import { track, type AnalyticsEvent } from "@/lib/analytics";
import type { BlogPostSummary } from "@/lib/blog";

const ideas = [
  "A robotic arm",
  "An autonomous rover",
  "A plant-watering robot",
  "A walking robot",
  "A mini humanoid",
];

export function WaitlistExperience({ backendConfigured, blogPosts = [] }: { backendConfigured: boolean; blogPosts?: BlogPostSummary[] }) {
  const [state, dispatch] = useReducer(experienceReducer, initialExperienceState);
  const [configAvailable, setConfigAvailable] = useState(backendConfigured);
  const reducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const submittedRef = useRef(false);
  const trackedRef = useRef(new Set<AnalyticsEvent>());

  function trackOnce(event: AnalyticsEvent) {
    if (trackedRef.current.has(event)) return;
    trackedRef.current.add(event);
    track(event);
  }

  useEffect(() => track("homepage_viewed"), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (state.screen === "signup" && !dialog.open) {
      dialog.showModal();
      window.setTimeout(() => emailRef.current?.focus(), 0);
    } else if (state.screen !== "signup" && dialog.open) {
      dialog.close();
    }
  }, [state.screen]);

  function openSignup() {
    if (submittedRef.current || state.signup.status === "submitting") return;
    track("waitlist_form_opened");
    dispatch({ type: "signup_opened" });
  }

  function saveIdea() {
    if (!state.draft.trim()) return;
    trackOnce("robot_idea_submitted");
    dispatch({ type: "idea_submitted" });
  }

  async function submitSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittedRef.current || state.signup.status === "submitting") return;
    submittedRef.current = true;
    const website = String(new FormData(event.currentTarget).get("website") || "");
    const body = JSON.stringify({ email: state.email, website, ...(state.idea ? { robotIdea: state.idea } : {}) });
    dispatch({ type: "signup_started" });
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body,
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        throw new Error("We couldn't confirm your spot. Please try again in a moment.");
      }
      const parsed = signupResultSchema.safeParse(payload);
      if (!response.ok) {
        const message = parsed.success && (parsed.data.status === "error" || parsed.data.status === "unavailable")
          ? parsed.data.message
          : "We couldn't confirm your spot. Please try again in a moment.";
        if (parsed.success && parsed.data.status === "unavailable") setConfigAvailable(false);
        throw new Error(message);
      }
      if (!parsed.success) throw new Error("We couldn't confirm your spot. Please try again in a moment.");

      const result = parsed.data;
      if (result.status === "unavailable" || result.status === "error") {
        setConfigAvailable(result.status !== "unavailable");
        throw new Error(result.message);
      }
      track("waitlist_signup_succeeded");
      dispatch({ type: "signup_succeeded", result });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      track("waitlist_signup_failed");
      dispatch({ type: "signup_failed", message });
    } finally {
      submittedRef.current = false;
    }
  }

  function closeSignup() {
    if (submittedRef.current || state.signup.status === "submitting") return;
    dispatch({ type: "signup_closed" });
  }

  const signupPending = state.signup.status === "submitting";
  const signupResult = state.signup.status === "success" ? state.signup.result : null;
  const confirmationMessage = signupResult?.status === "already_joined"
    ? "This email was already on the list. Existing signup details were left unchanged. We'll keep you updated as we build Zappd."
    : state.idea
      ? "Your idea is saved. We'll keep you updated as we build Zappd."
      : "We'll keep you updated as we build Zappd.";

  return (
    <div className="site-shell">
      <header className="site-nav">
        <a className="wordmark" href="#top" aria-label="Zappd home">zappd<span>.</span></a>
        <Link className="homepage-blog-link" href="/blog">Blog</Link>
        <button type="button" className="button button-nav" onClick={openSignup}>Join waitlist <MoveUpRight size={15}/></button>
      </header>

      <main id="top">
        <section className="hero-intro">
          <p className="eyebrow"><span className="eyebrow-rule"/> THE FUTURE OF ROBOT BUILDING</p>
          <h1>What robots will you <span>build?</span></h1>
          <p className="hero-subtitle">Now anyone can create the robots you&apos;ve always imagined. Describe what you want to build. Design, customize, and bring your own robots to life with Zappd.</p>
        </section>

        <section className="studio" aria-label="Zappd robotics studio">
          <div className="studio-grid">
            <div className="experience-panel-wrap">
              <AnimatePresence mode="wait" initial={false}>
                {state.screen === "prompt" && (
                  <motion.div className="prompt-panel" key="prompt" initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reducedMotion ? 0 : -6 }} transition={{ duration: reducedMotion ? 0 : 0.2 }}>
                    <div className="panel-heading">
                      <div><span className="micro-label"><span className="status-dot"/> START WITH AN IDEA</span><h2>Every robot starts with an idea.</h2></div>
                      <span className="panel-step">01 / 03</span>
                    </div>
                    <label className="field-label prompt-label" htmlFor="idea-input">What do you want to build?</label>
                    <div className="prompt-input-row">
                      <textarea
                        id="idea-input"
                        rows={3}
                        maxLength={500}
                        value={state.draft}
                        onFocus={() => track("robot_idea_input_started")}
                        onChange={(event) => {
                          dispatch({ type: "draft_changed", value: event.target.value });
                          if (event.target.value.trim()) trackOnce("custom_prompt_entered");
                        }}
                        onKeyDown={(event) => {
                          if ((event.metaKey || event.ctrlKey) && event.key === "Enter" && !event.nativeEvent.isComposing) {
                            event.preventDefault();
                            saveIdea();
                          }
                        }}
                        placeholder="A small robot that can navigate my room and pick up objects..."
                        aria-describedby="idea-help idea-count"
                      />
                      <span id="idea-count" className="character-count">{state.draft.length}/500</span>
                    </div>
                    <div className="prompt-actions">
                      <p id="idea-help" className="prompt-hint">Describe it in your own words.</p>
                      <button type="button" className="button button-primary idea-submit" disabled={!state.draft.trim()} onClick={saveIdea}>Explore my idea <ArrowRight size={16}/></button>
                    </div>
                    <div className="suggestion-block">
                      <span className="suggestion-label">NEED A STARTING POINT?</span>
                      <div className="suggestion-row">{ideas.map((idea) => <button key={idea} type="button" className="suggestion-chip" onClick={() => { dispatch({ type: "suggestion_selected", value: idea }); track("example_prompt_selected"); }}>{idea}</button>)}</div>
                    </div>
                    <div className="panel-foot"><span>CONCEPT INITIALIZATION</span><button type="button" onClick={openSignup}>Join without an idea <MoveUpRight size={13}/></button></div>
                  </motion.div>
                )}
                {state.screen === "concept" && (
                  <motion.div className="concept-panel" key="concept" initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reducedMotion ? 0 : -6 }} transition={{ duration: reducedMotion ? 0 : 0.22 }}>
                    <div className="concept-status"><span className="status-dot"/> CONCEPT CAPTURED</div>
                    <div className="concept-copy"><h2>Every robot starts with an idea.</h2><p className="idea-quote">{state.idea}</p><p className="concept-description">We&apos;re building Zappd to help bring ideas like yours to life. Save your concept and become one of our early builders.</p></div>
                    <div className="concept-actions"><button type="button" className="button button-primary" onClick={openSignup}>Save my idea &amp; get early access <ArrowRight size={16}/></button><button type="button" className="text-action" onClick={() => dispatch({ type: "idea_edit_requested" })}>Edit idea</button></div>
                  </motion.div>
                )}
                {state.screen === "confirmed" && (
                  <motion.div className="confirmed-panel" key="confirmed" initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.24 }}>
                    <div className="confirmation-head"><span className="confirmation-check"><Check size={18}/></span><div><span className="micro-label">ZAPPD / EARLY BUILDERS</span><h2>You&apos;re officially an early builder.</h2><p>{confirmationMessage}</p></div></div>
                    {signupResult?.status === "already_joined" && <p className="already-joined">Your existing signup and any saved idea were left unchanged.</p>}
                    {state.idea && <div className="confirmation-concept"><span className="micro-label">YOUR CONCEPT</span><p>{state.idea}</p></div>}
                    <ConceptCard idea={state.idea} name={state.robotName} onNameChange={(value) => dispatch({ type: "robot_name_changed", value })}/>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <RobotViewport onAnalytics={trackOnce}/>
          </div>
        </section>

        <section className="product-vision" aria-labelledby="vision-heading">
          <div className="vision-copy"><span className="micro-label">THE DIRECTION WE&apos;RE BUILDING TOWARD</span><h2 id="vision-heading">Now everyone can build their dream robots</h2><p>Bring your imagination to life with AI-powered robotics design, regardless of your engineering experience.</p><div className="concept-actions"><button type="button" className="button button-primary" onClick={openSignup}>Join waitlist <MoveUpRight size={15}/></button></div></div>
          <ol className="vision-steps">
            <li><span>01</span><div><h3>Imagine</h3><p>Describe the robot you want to build.</p></div></li>
            <li><span>02</span><div><h3>Design</h3><p>Explore and modify robotics designs with AI.</p></div></li>
            <li><span>03</span><div><h3>Build</h3><p>Understand the components and work toward bringing your robot to life.</p></div></li>
          </ol>
        </section>

        <section className="home-blog" aria-labelledby="home-blog-heading">
          <div className="home-blog-heading">
            <div><span className="micro-label">ZAPPD / FIELD NOTES</span><h2 id="home-blog-heading">Blog</h2></div>
            {blogPosts.length > 0 && <Link className="home-blog-all" href="/blog">View all articles <MoveUpRight size={14}/></Link>}
          </div>
          {blogPosts.length > 0 ? (
            <div className="home-blog-grid">
              {blogPosts.map((post) => (
                <Link className="home-blog-card" href={`/blog/${post.slug}`} key={post.slug}>
                  <time dateTime={post.date}>{new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${post.date}T00:00:00.000Z`))}</time>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <span>Read article <span aria-hidden="true">↗</span></span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="home-blog-empty">
              <p>Ideas, guides, and stories about building robots. Our first articles are on the way.</p>
              <Link className="button button-secondary" href="/blog">Explore the blog <MoveUpRight size={14}/></Link>
            </div>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-wordmark" href="#top">zappd<span>.</span></a>
        <span className="footer-copyright">© {new Date().getFullYear()} Zappd Robotics</span>
        <div className="footer-links"><Link href="/blog">Blog</Link><a href="/privacy">Privacy</a>{process.env.NEXT_PUBLIC_CONTACT_EMAIL && <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`}>Contact <MoveUpRight size={12}/></a>}</div>
        {!configAvailable && <span className="dev-status" role="status">WAITLIST STORAGE NOT CONFIGURED</span>}
      </footer>

      <dialog ref={dialogRef} className="signup-dialog" aria-labelledby="signup-heading" aria-describedby="signup-description" onCancel={(event) => { event.preventDefault(); closeSignup(); }} onClick={(event) => { if (event.target === dialogRef.current) closeSignup(); }}>
        <button type="button" className="dialog-close" aria-label="Close signup" onClick={closeSignup} disabled={signupPending}><X size={18}/></button>
        <div className="dialog-kicker"><span className="status-dot"/> EARLY ACCESS / ZAPPD</div>
        <h2 id="signup-heading">Become an early builder.</h2>
        <p id="signup-description" className="dialog-intro">Join the waitlist for early access and help shape the future of robot building.</p>
        {state.idea && <div className="attached-idea"><span className="micro-label">YOUR CONCEPT</span><p>{state.idea}</p></div>}
        <form className="signup-form" onSubmit={submitSignup}>
          <input className="honeypot" type="text" name="website" autoComplete="off" tabIndex={-1} aria-hidden="true"/>
          <label className="field-label" htmlFor="signup-email">EMAIL ADDRESS</label>
          <input ref={emailRef} id="signup-email" name="email" className="text-input" type="email" autoComplete="email" required maxLength={254} value={state.email} onChange={(event) => dispatch({ type: "email_changed", value: event.target.value })} placeholder="you@example.com"/>
          <p className="privacy-hint">Your email and concept stay private. Read our <a href="/privacy" target="_blank" rel="noreferrer">privacy notice</a>.</p>
          {state.signup.status === "error" && <p className="form-error" role="alert">{state.signup.message}</p>}
          <button className="button button-primary signup-submit" type="submit" disabled={signupPending}>
            {signupPending ? <><span className="button-spinner"/> Joining…</> : <>Join the waitlist <ArrowRight size={16}/></>}
          </button>
          <p className="dialog-note">{state.signup.status === "error" && !configAvailable ? "This preview needs server configuration before signups can be stored." : "No spam. Just a note when Zappd is ready."}</p>
        </form>
      </dialog>
    </div>
  );
}
