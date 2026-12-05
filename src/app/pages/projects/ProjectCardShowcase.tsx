"use client";

import { useRepoCard } from "./useRepoCard";
import type { RepoCardContributor, RepoCardData } from "./project-data";

type ProjectCardShowcaseProps = {
  owner: string;
  repo: string;
  fallback: RepoCardData;
  customDescription?: string;
  transitionKey?: string;
  alwaysTransitionName?: boolean;
  disableContributorLinks?: boolean;
};

export function ProjectCardShowcase({
  owner,
  repo,
  fallback,
  customDescription,
  alwaysTransitionName = false,
  transitionKey,
  disableContributorLinks = false,
}: ProjectCardShowcaseProps) {
  const data = useRepoCard(owner, repo, fallback);

  const formatRepoLabel = (value: string) =>
    value.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();

  const shouldApply = alwaysTransitionName || Boolean(transitionKey);
  const transitionModifier = transitionKey ?? "default";
  const cardClassName = `project-card${
    shouldApply ? ` project-card--transition-${transitionModifier}` : ""
  }`;

  const contributors: RepoCardContributor[] = data.contributors ?? [];

  const repoName = data.name ?? repo;
  const repoLabel = formatRepoLabel(repoName);
  const footerMetricValue = data.footerMetricValue;
  const footerMetricLabel = data.footerMetricLabel;
  const contributorCount = footerMetricValue ?? contributors.length;
  const showContributors = contributorCount > 10;
  const showFooterMetric = showContributors && footerMetricValue != null && Boolean(footerMetricLabel);
  const showAvatars = showContributors && !data.hideFooterAvatars && !showFooterMetric;

  return (
    <div className={cardClassName}>
      <div className="project-card__header">
        <div className="project-card__top">
          <div className="project-card__controls">
            <span className="project-card__dot project-card__dot--red" />
            <span className="project-card__dot project-card__dot--yellow" />
            <span className="project-card__dot project-card__dot--green" />
          </div>
          {data.stars > 10 && (
            <div className="project-card__stats">
              <span>{data.stars.toLocaleString()}</span>
              <i className="bi bi-star-fill" aria-hidden="true" />
            </div>
          )}
        </div>
        <div className="project-card__title">
          <span className="project-card__org">{owner}</span>
          <span className="project-card__slash">/</span>
          <span className="project-card__repo" title={repoName}>
            {repoLabel}
          </span>
        </div>
      </div>

      <p className="project-card__desc">
        {customDescription ?? data.description ?? "A neat little project fresh out of the oven."}
      </p>

      {showContributors && <div className="project-card__footer">
        {showAvatars ? (
          <div className="project-card__avatars">
            {contributors.map((contributor, i) => (
              disableContributorLinks ? (
                <span
                  key={`${contributor.login}-${i}`}
                  className={`project-card__avatar project-card__avatar--${((i % 4) + 1) as 1 | 2 | 3 | 4}`}
                  aria-label={`@${contributor.login}`}
                  title={`@${contributor.login}`}
                >
                  {contributor.avatar ? (
                    <img src={contributor.avatar} alt={`@${contributor.login} avatar`} />
                  ) : null}
                </span>
              ) : (
                <a
                  key={`${contributor.login}-${i}`}
                  className={`project-card__avatar project-card__avatar--${((i % 4) + 1) as 1 | 2 | 3 | 4}`}
                  href={contributor.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`@${contributor.login}`}
                  title={`@${contributor.login}`}
                >
                  {contributor.avatar ? (
                    <img src={contributor.avatar} alt={`@${contributor.login} avatar`} />
                  ) : null}
                </a>
              )
            ))}
          </div>
        ) : null}
        <span className="project-card__contributors">
          {showFooterMetric ? (
            <>
              {footerMetricValue.toLocaleString()} {footerMetricLabel}
            </>
          ) : (
            `${contributorCount.toLocaleString()} Contributors`
          )}
        </span>
      </div>}
    </div>
  );
}
