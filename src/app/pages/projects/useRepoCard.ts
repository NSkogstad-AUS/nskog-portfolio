"use client";

import { useEffect, useState } from "react";
import type { RepoCardData } from "./project-data";

export function useRepoCard(owner: string, repo: string, fallback: RepoCardData) {
  const [data, setData] = useState<RepoCardData>(fallback);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch(
          `/api/repo-card?owner=${encodeURIComponent(owner)}&repo=${encodeURIComponent(repo)}`
        );
        if (!res.ok) return;
        const json = await res.json();
        const expectedFullName = `${owner}/${repo}`.toLowerCase();
        if (
          typeof json?.fullName === "string" &&
          json.fullName.toLowerCase() !== expectedFullName
        ) {
          return;
        }
        if (!cancelled) setData((prev) => ({ ...prev, ...json }));
      } catch (err) {
        console.warn("repo card fetch failed", err);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [owner, repo]);

  return data;
}
