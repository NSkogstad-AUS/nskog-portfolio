"use client";

import { useEffect, useRef, useState } from "react";

type StatusBarProps = {
  time?: string;
};

type SiteCommitData = {
  shortSha: string;
  message: string;
  url: string;
};

export function StatusBar({ time }: StatusBarProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const [localTime, setLocalTime] = useState("");
  const [viewCount, setViewCount] = useState<number | null>(null);
  const [siteCommit, setSiteCommit] = useState<SiteCommitData | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    // Keep the navbar aligned with the footer's page-specific layout.
    const syncWidth = () => {
      const bounds = bar.getBoundingClientRect();
      document.documentElement.style.setProperty("--site-bar-width", `${bounds.width}px`);
      document.documentElement.style.setProperty("--site-bar-offset-x", `${bounds.left + bounds.width / 2 - window.innerWidth / 2}px`);
    };
    syncWidth();
    const observer = new ResizeObserver(syncWidth);
    observer.observe(bar);
    window.addEventListener("resize", syncWidth, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncWidth);
      document.documentElement.style.removeProperty("--site-bar-width");
      document.documentElement.style.removeProperty("--site-bar-offset-x");
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const bumpViews = async () => {
      const SESSION_KEY = "nskog-portfolio-view-counted";
      try {
        const hasSessionHit =
          typeof window !== "undefined" && window.sessionStorage.getItem(SESSION_KEY);

        const method = hasSessionHit ? "GET" : "POST";
        const res = await fetch("/api/profile-views", { method, cache: "no-store" });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const json = (await res.json()) as { total?: number };
        if (!cancelled) setViewCount(typeof json.total === "number" ? json.total : null);
        if (!hasSessionHit && typeof window !== "undefined") {
          window.sessionStorage.setItem(SESSION_KEY, "1");
        }
      } catch (err) {
        console.warn("Could not update profile view count", err);
        if (!cancelled) setViewCount(null);
      }
    };
    bumpViews();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (time) return;
    const updateTime = () => {
      const formatter = new Intl.DateTimeFormat("en-AU", {
        timeZone: "Australia/Melbourne",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setLocalTime(formatter.format(new Date()));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, [time]);

  const displayTime = time || localTime;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadSiteCommit = async () => {
      try {
        const res = await fetch("/api/site-commit", { cache: "no-store" });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const json = (await res.json()) as { commit?: SiteCommitData | null };
        if (!cancelled) {
          setSiteCommit(json.commit && typeof json.commit.shortSha === "string" ? json.commit : null);
        }
      } catch (err) {
        console.warn("Could not load site commit", err);
        if (!cancelled) setSiteCommit(null);
      }
    };

    loadSiteCommit();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleCopyEmail = async () => {
    const email = "nicolai@skogstad.com";
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.warn("Could not copy email", err);
    }
  };

  return (
    <div ref={barRef} className="status-bar">
      <div className="status-bar__group status-bar__group--left">
        <span className="status-bar__copy">© {new Date().getFullYear()} Nicolai Skogstad</span>
      </div>

      <div className="status-bar__group status-bar__group--links" aria-label="External links">
        {siteCommit ? (
          <a
            href={siteCommit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="status-bar__commit status-bar__commit-link"
            aria-label={`Active site commit ${siteCommit.shortSha}`}
            title={siteCommit.message}
          >
            <i className="bi bi-bezier2" aria-hidden="true" />
            <span>{siteCommit.shortSha}</span>
          </a>
        ) : (
          <span className="status-bar__commit" aria-label="Active site commit unavailable">
            <i className="bi bi-bezier2" aria-hidden="true" />
            <span>—</span>
          </span>
        )}
        <span className="status-bar__views" aria-label="Profile views">
          {viewCount ?? "—"} views
        </span>
        <div className="status-bar__actions" aria-label="Footer actions">
          <button
            type="button"
            className="status-bar__copy-btn"
            onClick={handleCopyEmail}
            aria-label="Copy email"
          >
            <span className="status-bar__tooltip">{copied ? "Copied!" : "Copy email"}</span>
            <i className="bi bi-clipboard" aria-hidden="true" />
          </button>
          <a href="mailto:nicolai@skogstad.com" aria-label="Email" className="status-bar__icon-link">
            <span className="status-bar__tooltip">Email</span>
            <i className="bi bi-envelope-fill" aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/nicolai-skogstad-8333a221b/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="status-bar__icon-link"
          >
            <span className="status-bar__tooltip">LinkedIn</span>
            <i className="bi bi-linkedin" aria-hidden="true" />
          </a>
          <a
            href="https://github.com/NSkogstad-AUS"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="status-bar__icon-link"
          >
            <span className="status-bar__tooltip">GitHub</span>
            <i className="bi bi-github" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
