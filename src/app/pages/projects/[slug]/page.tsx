import "../project.css";
import "./project-detail.css";
import { notFound } from "next/navigation";
import { ProjectCardShowcase } from "../ProjectCardShowcase";
import { ProjectRepositoryStats, ProjectVideoPreview } from "../ProjectVideoPreview";
import { StickyBackButton } from "../StickyBackButton";
import { ProjectImageGallery } from "../ProjectImageGallery";
import { findProject, projects } from "../project-data";
import { StatusBar } from "@/app/components/StatusBar";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const normalizedSlug = slug.replace(/\/+$/, "");
  const project = findProject(normalizedSlug);

  if (!project) {
    return notFound();
  }

  const repoUrl = `https://github.com/${project.owner}/${project.repo}`;
  const links = project.links.some((link) => link.href === repoUrl)
    ? project.links
    : [...project.links, { label: "GitHub Repo", href: repoUrl, icon: "github" }];

  return (
    <section className="project-detail project-detail--simple">
      <div className="project-detail__shell">
        <StickyBackButton href="/pages/projects/" className="project-detail__actions--top" />

        <div
          className={`project-detail__header-card project-detail__header-card--${project.slug}`}
        >
          {(project.previewVideo || project.previewImage) ? (
            <ProjectVideoPreview src={project.previewVideo} image={project.previewImage} poster={project.previewPoster} title={project.title} />
          ) : <ProjectCardShowcase
            owner={project.owner}
            repo={project.repo}
            customDescription={project.customDescription}
            fallback={project.fallback}
            transitionKey={project.slug}
            alwaysTransitionName
          />}
        </div>

        <div className="project-detail__heading-block">
          <h1>{project.title}</h1>
          {(project.previewVideo || project.previewImage) && <ProjectRepositoryStats owner={project.owner} repo={project.repo} fallback={project.fallback} />}
          <div className="project-detail__meta-row">
            <span className="project-detail__meta-item">
              <i className="bi bi-calendar-event" aria-hidden="true" /> {project.timeline}
            </span>
            <span className="project-detail__meta-item">
              <i className="bi bi-person-bounding-box" aria-hidden="true" /> {project.role}
            </span>
            <a
              className="project-detail__meta-item project-detail__meta-link"
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-github" aria-hidden="true" /> {project.owner}/{project.repo}
            </a>
          </div>
          <div className="project-detail__tags">
            {project.tags.map((tag) => (
              <span key={`${project.slug}-${tag}`} className="project-detail__tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <hr className="project-detail__divider" />

        <article className="project-detail__section">
          <h2>{project.title}</h2>
          <p>{project.context}</p>
          <p>{project.approach}</p>
        </article>

        {project.images?.length ? (
          <article className="project-detail__section project-detail__gallery">
            <h3>Screens</h3>
            <ProjectImageGallery images={project.images} slug={project.slug} />
          </article>
        ) : null}

        {project.highlights.length > 0 && <article className="project-detail__section">
          <h3>Key Features</h3>
          <ul className="project-detail__list">
            {project.highlights.map((item, idx) => (
              <li key={`${project.slug}-highlight-${idx}`}>
                <strong>{item.split(":")[0]}:</strong>{" "}
                {item.includes(":") ? item.split(":").slice(1).join(":").trim() : ""}
              </li>
            ))}
          </ul>
        </article>}

        {project.learnings.length > 0 && <article className="project-detail__section">
          <h3>Learnings</h3>
          <ul className="project-detail__list">
            {project.learnings.map((item, idx) => (
              <li key={`${project.slug}-learning-${idx}`}>{item}</li>
            ))}
          </ul>
        </article>}

        <div className="project-detail__actions project-detail__actions--bottom">
          {links.map((link) => (
            <a key={link.href} className="project-detail__button project-detail__button--ghost" href={link.href} target="_blank" rel="noopener noreferrer">
              {link.icon && <i className={`bi bi-${link.icon}`} aria-hidden="true" />}
              {link.label}
            </a>
          ))}
        </div>

        <StatusBar />
      </div>
    </section>
  );
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export const dynamic = "force-static";
export const dynamicParams = false;
