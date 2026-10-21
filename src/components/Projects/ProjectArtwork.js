import React from "react";
import { m, useReducedMotion } from "motion/react";
import {
  HiOutlineDocumentText,
  HiOutlineCpuChip,
  HiOutlineCircleStack,
  HiOutlineCommandLine,
  HiOutlineMusicalNote,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

const stages = {
  documents: ["EPO forms", "Hybrid retrieval", "Structured data"],
  pipeline: ["Plan & script", "Generate assets", "Review"],
  retrieval: ["Planning PDFs", "Pinecone", "Cited answers"],
  review: ["Pull request", "LLM review", "Feedback"],
};

export default function ProjectArtwork({ project }) {
  const reduced = useReducedMotion();
  if (project.image)
    return (
      <div className={`project-art art-${project.tone} project-art-image`}>
        <img src={project.image} alt="" loading="lazy" />
        <span className="project-art-label">
          {project.category.toUpperCase()}
        </span>
      </div>
    );
  const labels = stages[project.visual];
  return (
    <div className={`project-art art-${project.tone}`} aria-hidden="true">
      <span className="project-art-label">
        {project.visual === "survey"
          ? "ROLE-BASED WORKFLOWS"
          : project.visual === "monitor"
            ? "OBSERVABILITY"
            : project.visual === "prediction"
              ? "MODEL EXPERIMENTS"
              : project.visual === "music"
                ? "OBJECT-ORIENTED SYSTEMS"
                : "SYSTEM DESIGN"}
      </span>
      <span className="project-art-coordinate">〈 / 〉</span>
      {labels ? (
        <div className="project-flow">
          {labels.map((label, index) => (
            <React.Fragment key={label}>
              <div className="project-flow-node">
                {index === 0 ? (
                  <HiOutlineDocumentText />
                ) : index === 1 ? (
                  <HiOutlineCpuChip />
                ) : (
                  <HiOutlineCheckCircle />
                )}
                <span>{label}</span>
                <i>0{index + 1}</i>
              </div>
              {index < 2 && <span className="project-flow-arrow">→</span>}
            </React.Fragment>
          ))}
        </div>
      ) : project.visual === "survey" ? (
        <div className="project-survey">
          <div className="project-survey-roles">
            <span>Admin</span>
            <span>Respondent</span>
            <span>Helper</span>
          </div>
          <div className="project-survey-paper">
            <span>SURVEY / 01</span>
            <b />
            <b />
            <div>
              <i />
              <i />
              <i />
            </div>
            <strong>
              React <span>↔</span> Express <span>↔</span> MongoDB
            </strong>
          </div>
        </div>
      ) : project.visual === "music" ? (
        <div className="project-music">
          <HiOutlineMusicalNote />
          <div className="project-waveform">
            {[
              20, 44, 30, 65, 80, 50, 34, 66, 90, 53, 36, 64, 42, 22, 54, 78,
              42, 28,
            ].map((height, index) => (
              <i key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
          <span>songs / playlists / filters</span>
        </div>
      ) : (
        <div className="project-signals">
          <div className="project-signal-sidebar">
            {project.visual === "monitor" ? (
              <>
                <HiOutlineCircleStack />
                <span>TICKETS</span>
                <span>LOGS</span>
                <span>SIGNALS</span>
              </>
            ) : (
              <>
                <HiOutlineCommandLine />
                <span>XGBOOST</span>
                <span>MLP</span>
                <span>TABTRANSFORMER</span>
              </>
            )}
          </div>
          <svg viewBox="0 0 280 130" fill="none">
            <path
              d="M0 32H280M0 65H280M0 98H280M40 0V130M120 0V130M200 0V130"
              stroke="currentColor"
              opacity=".12"
            />
            <m.path
              d={
                project.visual === "monitor"
                  ? "M0 95L25 80L45 92L68 30L85 72L110 65L130 84L155 44L180 62L205 24L230 53L255 20L280 37"
                  : "M0 115C45 115 35 65 80 78S140 50 165 55S215 10 280 15"
              }
              stroke="currentColor"
              strokeWidth="2"
              initial={{ pathLength: reduced ? 1 : 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: reduced ? 0 : 1.4 }}
            />
            <path
              d="M0 110C50 100 90 105 135 70S200 65 280 32"
              stroke="currentColor"
              opacity=".35"
              strokeDasharray="4 6"
            />
          </svg>
        </div>
      )}
      <div className="project-art-foot">
        <span>SEP AMINIAN / SELECTED WORK</span>
        <span>↗</span>
      </div>
    </div>
  );
}
