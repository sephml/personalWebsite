import React from "react";
import { Link } from "react-router-dom";
import { m } from "motion/react";
import { HiArrowUpRight } from "react-icons/hi2";
import { Reveal } from "../Home/MotionPrimitives";
import "./Portfolio.css";

export function PageHeading({ index, label, title, accent, children, action }) {
  return (
    <header className="portfolio-heading">
      <m.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <div className="home-eyebrow">
          <span className="home-index">{index}</span>
          {label}
          <span className="home-hairline" />
        </div>
        <h1 className="portfolio-title">
          {title} <em>{accent}</em>
          <span>.</span>
        </h1>
        {children && <div className="portfolio-intro">{children}</div>}
      </m.div>
      {action && <div className="portfolio-heading-action">{action}</div>}
    </header>
  );
}

export function SectionHeading({ index, title, accent, children }) {
  return (
    <Reveal className="portfolio-section-heading">
      <span className="portfolio-kicker">{index}</span>
      <h2>
        {title} <em>{accent}</em>
      </h2>
      {children}
    </Reveal>
  );
}

export function PageNext({ to, label, children }) {
  return (
    <Reveal className="home-next">
      <span>{label}</span>
      <Link to={to}>
        {children}
        <HiArrowUpRight />
      </Link>
    </Reveal>
  );
}

export default function PageShell({ children, className = "" }) {
  return (
    <main className={`home-page portfolio-page ${className}`}>
      <div className="portfolio-grid-wash" aria-hidden="true" />
      <div className="home-shell portfolio-shell">{children}</div>
    </main>
  );
}
