import React from "react";
import { m } from "motion/react";
import { SiVisualstudiocode, SiLinux, SiWindows } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { VscAzure } from "react-icons/vsc";
import { Reveal } from "../Home/MotionPrimitives";

const tools = [
  { icon: SiWindows, name: "Windows" },
  { icon: SiLinux, name: "Linux" },
  { icon: SiVisualstudiocode, name: "VS Code" },
  { icon: FaAws, name: "AWS" },
  { icon: VscAzure, name: "Azure" },
];
export default function Toolstack() {
  return (
    <div className="tool-grid">
      {tools.map(({ icon: Icon, name }, index) => (
        <Reveal key={name} delay={index * 0.04}>
          <m.div className="tool-tile" whileHover={{ y: -6 }}>
            <Icon aria-hidden="true" />
            <span>{name}</span>
            <span className="tool-tile-corner" aria-hidden="true">
              ↗
            </span>
          </m.div>
        </Reveal>
      ))}
    </div>
  );
}
