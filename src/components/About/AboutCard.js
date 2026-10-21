import React from "react";

export default function AboutCard() {
  return (
    <article className="about-story portfolio-panel">
      <span className="portfolio-kicker">TEHRAN → LONDON</span>
      <h2>
        Curiosity, made
        <br />
        <em>practical.</em>
      </h2>
      <p>
        Hi, I'm <strong>Sep</strong>, originally from <strong>Tehran</strong>{" "}
        and currently based in <strong>London, UK</strong>.
      </p>
      <p>
        I hold an MSc in Artificial Intelligence from Queen Mary University of
        London (Distinction), where I developed a deep passion for machine
        learning and AI systems.
      </p>
      <p>
        As a Machine Learning Engineer, I specialise in building
        production-ready AI solutions with a focus on Large Language Models and
        their practical applications, transforming research concepts into
        scalable, real-world products.
      </p>
      <div className="about-offline">
        <span className="portfolio-kicker">WHEN I'M NOT CODING</span>
        <ul>
          <li>Playing video games</li>
          <li>Running</li>
          <li>Watching series</li>
        </ul>
      </div>
    </article>
  );
}
