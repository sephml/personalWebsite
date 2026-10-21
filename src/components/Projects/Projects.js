import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, m } from "motion/react";
import { FaGithub } from "react-icons/fa";
import { HiArrowUpRight, HiOutlineLockClosed } from "react-icons/hi2";
import PageShell, { PageHeading, PageNext } from "../Layout/PageShell";
import { Reveal } from "../Home/MotionPrimitives";
import ProjectArtwork from "./ProjectArtwork";
import {
  projects,
  projectCategories,
  filterProjects,
} from "../../data/projects";

export default function Projects() {
  const [category, setCategory] = useState("All work");
  const visible = filterProjects(category);
  return (
    <PageShell className="projects-page">
      <PageHeading
        index="04"
        label="SELECTED WORK"
        title="Ideas into"
        accent="systems"
        action={
          <a
            className="portfolio-text-link"
            href="https://github.com/sephml"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub /> GitHub <HiArrowUpRight />
          </a>
        }
      >
        <p>
          A selection of projects spanning production AI, full-stack
          applications, and machine learning research. Want to collaborate?{" "}
          <a
            href="https://www.linkedin.com/in/amirsepehr-aminian/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Let's talk.
          </a>
        </p>
      </PageHeading>
      <div className="project-toolbar">
        <div
          className="portfolio-filters"
          role="group"
          aria-label="Filter projects"
        >
          {projectCategories.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={category === filter}
              onClick={() => setCategory(filter)}
            >
              {filter}
              <span>{filterProjects(filter).length}</span>
            </button>
          ))}
        </div>
        <span className="project-result-count" aria-live="polite">
          {visible.length} / {projects.length} projects
        </span>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={category}
          className="project-gallery"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {visible.map((project, index) => (
            <Reveal
              key={project.id}
              className={`project-reveal${project.featured ? " project-featured" : ""}`}
              delay={Math.min(index % 2, 1) * 0.07}
            >
              <article
                className="portfolio-project-card"
                aria-labelledby={`project-${project.id}`}
              >
                <ProjectArtwork project={project} />
                <div className="project-card-body">
                  <div className="project-card-meta">
                    <span>{project.category}</span>
                    <span>{project.kind}</span>
                  </div>
                  <h2 id={`project-${project.id}`}>{project.title}</h2>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-description">{project.description}</p>
                  {project.outcome && (
                    <div className="project-outcome">
                      <span>↗</span>
                      {project.outcome}
                    </div>
                  )}
                  <div className="portfolio-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="project-card-links">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaGithub /> View source <HiArrowUpRight />
                      </a>
                    ) : project.source === "cv" ? (
                      <Link to="/resume">
                        View CV <HiArrowUpRight />
                      </Link>
                    ) : (
                      <span className="project-source-note">
                        {project.source === "private" ? (
                          <>
                            <HiOutlineLockClosed /> Private repository
                          </>
                        ) : (
                          "Research project"
                        )}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </m.div>
      </AnimatePresence>
      <PageNext to="/experience" label="BEHIND THE PROJECTS">
        The experience
      </PageNext>
    </PageShell>
  );
}
