import React from "react";
import { Link } from "react-router-dom";
import { HiArrowUpRight } from "react-icons/hi2";
import PageShell, {
  PageHeading,
  SectionHeading,
  PageNext,
} from "../Layout/PageShell";
import { Reveal, TiltSurface } from "../Home/MotionPrimitives";
import { useReducedMotion } from "motion/react";
import portrait from "../../Assets/sep.png";
import AboutCard from "./AboutCard";
import Skills from "./Skills";
import Toolstack from "./Toolstack";
import Github from "./Github";

export default function About() {
  const reduced = useReducedMotion();
  return (
    <PageShell className="about-page">
      <PageHeading
        index="02"
        label="THE PERSON & THE PRACTICE"
        title="A little"
        accent="about me"
        action={
          <Link className="portfolio-text-link" to="/experience">
            The journey <HiArrowUpRight />
          </Link>
        }
      >
        <p>
          Machine learning, software engineering, and the curiosity that
          connects them.
        </p>
      </PageHeading>
      <div className="about-introduction">
        <Reveal>
          <AboutCard />
        </Reveal>
        <Reveal delay={0.1}>
          <TiltSurface still={reduced} className="about-identity">
            <div className="about-identity-portrait">
              <img
                src={portrait}
                alt="Illustrated portrait of Sep Aminian"
                width="697"
                height="570"
              />
              <span aria-hidden="true">✦</span>
            </div>
            <dl>
              {[
                { label: "Based in", value: "London, UK" },
                { label: "Education", value: "MSc AI · Distinction" },
                { label: "Focus", value: "LLMs & Production AI" },
                { label: "Right now", value: "Building Something Cool" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </TiltSurface>
        </Reveal>
      </div>
      <section className="portfolio-section">
        <SectionHeading
          index="01 / CAPABILITIES"
          title="Professional"
          accent="skillset"
        />
        <Skills />
      </section>
      <section className="portfolio-section">
        <SectionHeading
          index="02 / ENVIRONMENT"
          title="Tools &"
          accent="platforms"
        />
        <Toolstack />
      </section>
      <section className="portfolio-section">
        <Github />
      </section>
      <PageNext to="/project" label="PUTTING IT INTO PRACTICE">
        Explore the work
      </PageNext>
    </PageShell>
  );
}
