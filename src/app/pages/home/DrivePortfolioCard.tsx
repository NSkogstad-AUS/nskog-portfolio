"use client";

import { useEffect, useRef, useState } from "react";
import "./drive-portfolio-card.css";

export function DrivePortfolioCard() {
  const cardRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const gameRef = useRef<HTMLIFrameElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const closingRef = useRef(false);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || !event.data) return;
      if (event.source === gameRef.current?.contentWindow) {
        if (event.data.type === "drive-ready") { setReady(true); setFailed(false); }
        if (event.data.type === "drive-error") setFailed(true);
        if (event.data.type === "drive-close") closeGame();
      }
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  });

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open || ready) return;
    const timeout = window.setTimeout(() => setFailed(true), 45_000);
    return () => window.clearTimeout(timeout);
  }, [open, ready]);

  useEffect(() => {
    return () => { animationRef.current?.cancel(); };
  }, []);

  function cardTransform() {
    const card = cardRef.current!.getBoundingClientRect();
    const dialog = dialogRef.current!.getBoundingClientRect();
    return `translate(${card.left - dialog.left}px, ${card.top - dialog.top}px) scale(${card.width / dialog.width}, ${card.height / dialog.height})`;
  }

  function openGame() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    closingRef.current = false;
    setReady(false);
    setFailed(false);
    setOpen(true);
    dialog.showModal();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    animationRef.current = dialog.animate(
      reduced ? [{ opacity: 0 }, { opacity: 1 }] : [
        { transform: cardTransform(), borderRadius: "12px" },
        { transform: "none", borderRadius: "16px" },
      ],
      { duration: reduced ? 120 : 520, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );
  }

  function closeGame() {
    const dialog = dialogRef.current;
    if (!dialog?.open || closingRef.current) return;
    closingRef.current = true;
    gameRef.current?.contentWindow?.postMessage({ type: "drive-pause" }, window.location.origin);
    animationRef.current?.cancel();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animation = dialog.animate(
      reduced ? [{ opacity: 1 }, { opacity: 0 }] : [
        { transform: "none", borderRadius: "16px" },
        { transform: cardTransform(), borderRadius: "12px" },
      ],
      { duration: reduced ? 100 : 300, easing: "cubic-bezier(0.4, 0, 1, 1)", fill: "forwards" },
    );
    animationRef.current = animation;
    animation.onfinish = () => {
      dialog.close();
      animation.cancel();
      setOpen(false);
      setReady(false);
      closingRef.current = false;
      cardRef.current?.focus({ preventScroll: true });
    };
  }

  return (
    <>
      <div className="card5__button2 drive-card">
        {/* Pre-recorded orbit of the intro camera: no WebGL until someone plays. */}
        <video
          className="drive-card__poster"
          src="/assets/drive-portfolio.mp4"
          poster="/assets/drive-portfolio-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          aria-hidden="true"
        />
        <button
          ref={cardRef}
          className="drive-card__trigger"
          type="button"
          onClick={openGame}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="drive-game-dialog"
          aria-label="Expand and play the 3D portfolio"
        >
          <span className="drive-card__caption">
            <span className="drive-card__copy">
              <span className="drive-card__description">Take a drive through my 3D portfolio.</span>
            </span>
            <span className="drive-card__play">
              <i className="bi bi-play-fill" aria-hidden="true" />
              <span>Play</span>
            </span>
          </span>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        id="drive-game-dialog"
        className="drive-game"
        aria-labelledby="drive-game-title"
        onCancel={(event) => { event.preventDefault(); closeGame(); }}
        onClick={(event) => { if (event.target === event.currentTarget) closeGame(); }}
      >
        <div className="drive-game__shell">
          <header className="drive-game__header">
            <h2 id="drive-game-title">Drive-through portfolio</h2>
            <button className="drive-game__close" type="button" onClick={closeGame} aria-label="Close game and return to portfolio" autoFocus>
              <span>Back to portfolio</span>
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>
          </header>
          <div className="drive-game__stage" aria-busy={open && !ready && !failed}>
            <img className="drive-game__poster" src="/assets/drive-portfolio-poster.jpg" alt="" />
            {open && (
              <iframe
                ref={gameRef}
                className={`drive-game__frame${ready && !failed ? " is-ready" : ""}`}
                src="/drive-portfolio/?embed=play"
                title="Playable drive-through portfolio"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            )}
            {open && (!ready || failed) && (
              <div className="drive-game__status" role="status">
                <p>{failed ? "The island could not load here." : "Getting the island ready…"}</p>
                {failed ? (
                  <a href="/drive-portfolio/" target="_blank" rel="noopener noreferrer">Try opening it in a new tab <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>
                ) : <span>You’ll be driving in a moment.</span>}
              </div>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
