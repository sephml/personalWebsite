import React from "react";
import { m } from "motion/react";
import { CgCPlusPlus } from "react-icons/cg";
import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiPython,
  DiGit,
} from "react-icons/di";
import {
  SiPytorch,
  SiTensorflow,
  SiScikitlearn,
  SiSpacy,
  SiOpenai,
  SiNumpy,
  SiPandas,
  SiDocker,
  SiTypescript,
} from "react-icons/si";
import {
  HiOutlineCommandLine,
  HiOutlineCircleStack,
  HiOutlineCloud,
  HiOutlineCpuChip,
  HiOutlineCodeBracket,
} from "react-icons/hi2";
import { Reveal } from "../Home/MotionPrimitives";

const skillCategories = [
  {
    title: "Languages & Core",
    label: "THE BUILDING BLOCKS",
    skills: [
      { icon: DiPython, name: "Python" },
      { icon: SiTypescript, name: "TypeScript" },
      { icon: DiJavascript1, name: "JavaScript" },
      { icon: CgCPlusPlus, name: "C++" },
      { icon: HiOutlineCodeBracket, name: "C# / .NET" },
    ],
  },
  {
    title: "Machine Learning",
    label: "MODELS TO PRODUCTION",
    skills: [
      { icon: SiPytorch, name: "PyTorch" },
      { icon: SiTensorflow, name: "TensorFlow / Keras" },
      { icon: SiScikitlearn, name: "Scikit-learn" },
      { icon: HiOutlineCpuChip, name: "XGBoost / ONNX" },
      { icon: HiOutlineCommandLine, name: "MLflow" },
    ],
  },
  {
    title: "NLP & LLM Systems",
    label: "LANGUAGE, RETRIEVAL, AGENTS",
    skills: [
      { icon: SiOpenai, name: "OpenAI / RAG" },
      { icon: HiOutlineCpuChip, name: "LangGraph / LangChain" },
      { icon: SiSpacy, name: "spaCy / Transformers" },
      { icon: HiOutlineCommandLine, name: "DeepEval / RAGAS" },
    ],
  },
  {
    title: "Data & Retrieval",
    label: "FOUNDATIONS FOR INTELLIGENCE",
    skills: [
      { icon: SiNumpy, name: "NumPy" },
      { icon: SiPandas, name: "Pandas" },
      { icon: HiOutlineCircleStack, name: "SQL / PostgreSQL" },
      { icon: HiOutlineCircleStack, name: "MongoDB / Pinecone" },
    ],
  },
  {
    title: "Web & Backend",
    label: "THE COMPLETE APPLICATION",
    skills: [
      { icon: DiReact, name: "React" },
      { icon: DiNodejs, name: "Node.js / Express" },
      { icon: HiOutlineCommandLine, name: "FastAPI / Pydantic" },
      { icon: DiPython, name: "Async Python / pytest" },
    ],
  },
  {
    title: "Cloud & Delivery",
    label: "SHIPPING WITH CONFIDENCE",
    skills: [
      { icon: SiDocker, name: "Docker" },
      { icon: DiGit, name: "Git / GitHub Actions" },
      { icon: HiOutlineCloud, name: "Azure / AWS" },
      { icon: HiOutlineCommandLine, name: "Azure DevOps / CI/CD" },
    ],
  },
];

export default function Skills() {
  return (
    <div className="skill-categories">
      {skillCategories.map((category, index) => (
        <Reveal
          className="skill-category portfolio-panel"
          key={category.title}
          delay={(index % 2) * 0.08}
        >
          <div className="skill-category-top">
            <span className="portfolio-kicker">{category.label}</span>
            <span>0{index + 1}</span>
          </div>
          <h3>{category.title}</h3>
          <div className="skill-items">
            {category.skills.map(({ icon: Icon, name }) => (
              <m.div key={name} className="skill-item" whileHover={{ x: 4 }}>
                <Icon aria-hidden="true" />
                <span>{name}</span>
              </m.div>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
