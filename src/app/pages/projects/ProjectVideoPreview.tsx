"use client";

import { useRef, useState } from "react";
import type { RepoCardData } from "./project-data";
import { useRepoCard } from "./useRepoCard";
import "./project-video-preview.css";

export function ProjectVideoPreview({ src, image, poster, title }: { src?: string; image?: string; poster?: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const play = () => {
    const video = videoRef.current;
    if (video?.paused) void video.play().catch(() => {});
  };

  return (
    <div className="project-video-preview" onPointerEnter={play}>
      {failed || !src ? (
        (image || poster) ? <img src={image || poster} alt={`${title} product preview`} /> : <span>{title} preview</span>
      ) : (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          aria-label={`${title} product demo preview`}
          onCanPlay={play}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export function ProjectRepositoryStats({ owner, repo, fallback }: { owner: string; repo: string; fallback: RepoCardData }) {
  const data = useRepoCard(owner, repo, fallback);
  const count = data.footerMetricValue ?? (data.contributors?.length || undefined);
  const label = data.footerMetricLabel ?? "Contributors";
  const showStars = data.stars > 10;
  const showContributors = count != null && count > 10;

  if (!showStars && !showContributors) return null;

  return (
    <div className="project-repository-stats" aria-label="GitHub repository statistics">
      {showStars && <span><i className="bi bi-star" aria-hidden="true" /> <strong>{data.stars.toLocaleString()}</strong> stars</span>}
      {showContributors && <span><i className="bi bi-people" aria-hidden="true" /> <strong>{count.toLocaleString()}</strong> {label.toLowerCase()}</span>}
    </div>
  );
}
