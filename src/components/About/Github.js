import React from "react";
import GitHubCalendar from "react-github-calendar";
import { SectionHeading } from "../Layout/PageShell";
import { Reveal } from "../Home/MotionPrimitives";

export default function Github() {
  return (
    <>
      <SectionHeading index="03 / CONSISTENCY" title="Days I" accent="code" />
      <Reveal className="github-panel portfolio-panel">
        <div className="github-panel-top">
          <span>sephml / contributions</span>
          <a
            href="https://github.com/sephml"
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub ↗
          </a>
        </div>
        <div className="github-calendar-scroll">
          <GitHubCalendar
            username="sephml"
            blockSize={13}
            blockMargin={4}
            theme={{
              level0: "#25323a",
              level1: "#24583b",
              level2: "#3d9650",
              level3: "#82d85b",
              level4: "#d4fa8c",
            }}
            fontSize={11}
            style={{ color: "#aeb7b7" }}
          />
        </div>
      </Reveal>
    </>
  );
}
