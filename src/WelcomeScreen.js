import React, {useEffect, useState} from "react";
import "./WelcomeScreen.scss";

export default function WelcomeScreen({onComplete}) {
  const [leaving, setLeaving] = useState(false);
  const [counterFailed, setCounterFailed] = useState(false);
  const [visitCount, setVisitCount] = useState(null);

  useEffect(() => {
    let active = true;
    async function countVisit() {
      try {
        const response = await fetch("/api/visits", {cache: "no-store"});
        if (!response.ok) throw new Error("Counter unavailable");
        const {count} = await response.json();
        if (!Number.isSafeInteger(count) || count < 0)
          throw new Error("Invalid count");
        if (active) setVisitCount(count);
      } catch {
        if (active) setCounterFailed(true);
      }
    }
    countVisit();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const exitTimer = window.setTimeout(
      () => setLeaving(true),
      reducedMotion ? 1600 : 2600
    );
    const finishTimer = window.setTimeout(
      onComplete,
      reducedMotion ? 1700 : 3200
    );
    const handleKey = event => {
      if (event.key === "Escape") onComplete();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [onComplete]);

  return (
    <section
      className={`welcome-screen${leaving ? " is-leaving" : ""}`}
      aria-label="Welcome to Raushan Kumar's portfolio"
    >
      <div className="welcome-grid" aria-hidden="true" />
      <div className="welcome-glow" aria-hidden="true" />
      <div className="welcome-topline">
        <span className="welcome-monogram">
          rk<span>.</span>
        </span>
      </div>
      <div className="welcome-art" aria-hidden="true">
        <div className="welcome-orbit orbit-one">
          <span />
        </div>
        <div className="welcome-orbit orbit-two">
          <span />
        </div>
      </div>
      <div className="welcome-copy">
        <h1 className="welcome-name">
          <span>Raushan</span>
          <span className="welcome-signature">
            Kumar<span className="welcome-period">.</span>
          </span>
        </h1>
        <div className="welcome-rule" aria-hidden="true">
          <span />
        </div>
        <div className="welcome-visit-counter">
          <span className="welcome-visit-label">Total visits</span>
          {counterFailed ? (
            <span className="welcome-counter-error">
              Visit counter unavailable
            </span>
          ) : (
            <span className="welcome-visit-number" aria-live="polite">
              {visitCount === null
                ? "\u2026"
                : visitCount.toLocaleString("en-US")}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
