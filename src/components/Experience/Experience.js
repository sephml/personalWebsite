import React, { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import {
  HiOutlineBriefcase,
  HiOutlineAcademicCap,
  HiArrowUpRight,
} from "react-icons/hi2";
import { Link } from "react-router-dom";
import PageShell, { PageHeading, PageNext } from "../Layout/PageShell";
import { Reveal } from "../Home/MotionPrimitives";
import { experiences } from "../../data/experience";

export default function Experience() {
  const [filter, setFilter] = useState("All chapters");
  const visible = experiences.filter(
    (entry) =>
      filter === "All chapters" ||
      entry.type === (filter === "Work" ? "work" : "education"),
  );
  return (
    <PageShell className="experience-page">
      <PageHeading
        index="03"
        label="THE JOURNEY"
        title="Built through"
        accent="experience"
        action={
          <Link className="portfolio-text-link" to="/resume">
            View CV <HiArrowUpRight />
          </Link>
        }
      >
        <p>
          Education and professional experience in AI and Machine Learning. From
          research foundations to systems running in production.
        </p>
      </PageHeading>
      <div className="career-layout">
        <aside className="career-index">
          <span className="portfolio-kicker">CHAPTERS</span>
          <div
            className="portfolio-filters career-filters"
            role="group"
            aria-label="Filter experience"
          >
            {["All chapters", "Work", "Education"].map((value) => (
              <button
                type="button"
                key={value}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {value}
                <span>
                  {value === "All chapters"
                    ? "06"
                    : value === "Work"
                      ? "04"
                      : "02"}
                </span>
              </button>
            ))}
          </div>
          <div className="career-sidebar-note">
            <span>2022 → NOW</span>
            <p>
              Research.
              <br />
              Build.
              <br />
              <em>Ship.</em>
            </p>
          </div>
        </aside>
        <AnimatePresence mode="wait" initial={false}>
          <m.ol
            className="career-timeline"
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {visible.map((entry) => (
              <li key={entry.id} className={`career-item career-${entry.type}`}>
                <span className="career-node" aria-hidden="true">
                  {entry.type === "work" ? (
                    <HiOutlineBriefcase />
                  ) : (
                    <HiOutlineAcademicCap />
                  )}
                </span>
                <Reveal>
                  <article className="career-card">
                    <div className="career-card-top">
                      <span className="career-date">{entry.date}</span>
                      <span>{entry.location}</span>
                    </div>
                    <div className="career-role">
                      <div>
                        <h2>{entry.title}</h2>
                        <p>{entry.company}</p>
                      </div>
                      <div className="career-metric">
                        <strong>{entry.metric}</strong>
                        <span>{entry.metricLabel}</span>
                      </div>
                    </div>
                    <ul className="career-details">
                      {entry.description.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                    <div className="portfolio-tags">
                      {entry.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </m.ol>
        </AnimatePresence>
      </div>
      <PageNext to="/project" label="THE WORK IN PRACTICE">
        Selected projects
      </PageNext>
    </PageShell>
  );
}
