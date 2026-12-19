import search from "../Assets/Projects/searchengine.png";
import nlp from "../Assets/Projects/nlp.jpg";
import vision from "../Assets/Projects/CNN.png";
import frozen from "../Assets/Projects/deepq.png";
import mcts from "../Assets/Projects/mcts.png";

// Professional project details are drawn from public/Sep_Aminian_CV.pdf.
// Repository projects were checked against their READMEs, manifests and source trees.
// Private repositories deliberately have no public source-code link.
export const projects = [
  {
    id: "cruxai",
    title: "CRUXAI",
    subtitle: "Document understanding, in production.",
    category: "AI systems",
    kind: "Professional work",
    visual: "documents",
    tone: "gold",
    featured: true,
    description:
      "A production document-understanding system for EPO communication forms. Azure Document Intelligence, hybrid BM25 and dense-vector retrieval, and GPT-4.1 turn complex correspondence into structured data.",
    outcome: "80% less manual review",
    technologies: [
      "GPT-4.1",
      "Azure AI Search",
      "Document Intelligence",
      "RAG",
    ],
    source: "cv",
  },
  {
    id: "content-pipeline",
    title: "Content Creation Pipeline",
    subtitle: "A creative pipeline. A single container.",
    category: "AI systems",
    kind: "Personal project · In development",
    visual: "pipeline",
    tone: "copper",
    description:
      "A self-hosted YouTube content pipeline for a historical-stories channel, designed for Raspberry Pi 5. Scheduled stages, provider integrations, spend tracking and a review dashboard run behind FastAPI, with SQLite migrations and Docker deployment.",
    outcome: "Self-hosted on Raspberry Pi 5",
    technologies: ["Python", "FastAPI", "APScheduler", "SQLModel", "Docker"],
    source: "private",
  },
  {
    id: "survey-platform",
    title: "Survey Platform",
    subtitle: "One platform. Three perspectives.",
    category: "Applications",
    kind: "Personal project",
    visual: "survey",
    tone: "blue",
    description:
      "A survey application with admin, respondent and helper dashboards. A React and TypeScript interface supports survey creation, completion tracking and response exports, backed by an Express API, MongoDB and JWT authentication.",
    outcome: "Admin, respondent & helper workflows",
    technologies: ["React", "TypeScript", "Material UI", "Express", "MongoDB"],
    source: "private",
  },
  {
    id: "production-monitoring",
    title: "Agentic Production Monitoring",
    subtitle: "From user report to system behaviour.",
    category: "AI systems",
    kind: "Professional work",
    visual: "monitor",
    tone: "copper",
    description:
      "An agentic monitoring flow that runs hourly, clustering user-raised tickets and linking related reports to custom team tickets. Production logs, monitoring graphs and charts sit alongside those clusters in one operational view.",
    outcome: "Hourly ticket clustering",
    technologies: [
      "Agentic workflows",
      "Ticket clustering",
      "Production logs",
      "Observability",
    ],
    source: "cv",
  },
  {
    id: "pricing-prediction",
    title: "Pricing Prediction API",
    subtitle: "Better estimates, backed by experiments.",
    category: "AI systems",
    kind: "Professional work",
    visual: "prediction",
    tone: "blue",
    description:
      "A timesheet-based pricing prediction service comparing XGBoost, MLP and TabTransformer models. Feature engineering, cross-validation and MLflow experiment tracking support model selection, with delivery through a containerised inference API.",
    outcome: "30% reduction in prediction error",
    technologies: ["XGBoost", "PyTorch", "TabTransformer", "MLflow", "Docker"],
    source: "cv",
  },
  {
    id: "planning-assistant",
    title: "Planning AI Assistant",
    subtitle: "A million documents. Answers with sources.",
    category: "AI systems",
    kind: "Team lead · Apr 2024–Present",
    visual: "retrieval",
    tone: "gold",
    description:
      "Led a team building a scalable pipeline for one million planning application PDFs. Pinecone retrieval and distributed processing support GPT-4 extraction of 140+ features, a source-referenced planning assistant, and facet-based search.",
    outcome: "1M PDFs · 140+ extracted features",
    technologies: [
      "GPT-4",
      "Pinecone",
      "LangChain",
      "Flask",
      "MongoDB",
      "Express",
    ],
    source: "cv",
  },
  {
    id: "legal-triage",
    title: "Legal Correspondence Triage",
    subtitle: "Intent, drafts and next steps.",
    category: "AI systems",
    kind: "Professional work",
    visual: "pipeline",
    tone: "blue",
    description:
      "LangGraph workflows triage inbound legal correspondence, classify intent, draft first-pass responses and predict next-step actions. FastAPI and async orchestration handle concurrent incoming streams.",
    outcome: "Concurrent agentic workflows",
    technologies: ["LangGraph", "FastAPI", "Async Python", "LLMs"],
    source: "cv",
  },

  {
    id: "utunes",
    title: "UTunes",
    subtitle: "Music discovery, built in C++.",
    category: "Applications",
    kind: "Personal project",
    visual: "music",
    tone: "gold",
    description:
      "A Spotify-like music application written in C++, with song, user, playlist and filter modules. An object-oriented exploration of the systems behind a music library.",
    outcome: "Object-oriented application design",
    technologies: ["C++", "OOP", "Make"],
    source: "public",
    github: "https://github.com/sephml/UTunes",
  },
  {
    id: "cord19",
    title: "CORD-19 Search Engine",
    subtitle: "Research, made searchable.",
    category: "Research",
    kind: "Team project",
    image: search,
    tone: "blue",
    description:
      "An information-retrieval system for COVID-19 research articles, combining a Python search backend and a web interface to explore and rank papers.",
    technologies: ["Python", "Node.js", "Information retrieval", "BM25"],
    source: "public",
    github: "https://github.com/sephml/IR_search_engine",
  },
  {
    id: "nlp-suite",
    title: "NLP Suite",
    subtitle: "Learning the structure of language.",
    category: "Research",
    kind: "ML research",
    image: nlp,
    tone: "copper",
    description:
      "Neural architectures for language modelling, machine translation, named entity recognition and co-reference resolution, using PyTorch and TensorFlow with contextual embeddings and attention.",
    technologies: ["PyTorch", "TensorFlow", "BERT", "ELMO", "Attention"],
    source: "public",
    github: "https://github.com/sephml/NN_NLP_labs",
  },
  {
    id: "computer-vision",
    title: "Deep Learning for Computer Vision",
    subtitle: "Inside the architectures.",
    category: "Research",
    kind: "ML research",
    image: vision,
    tone: "gold",
    description:
      "Implementations of convolutional architectures including GoogLeNet, VGG16 and ResNet, exploring image classification on MNIST and CIFAR-10 alongside super-resolution and generative models.",
    technologies: ["PyTorch", "CNNs", "ResNet", "VGG16", "CUDA"],
    source: "public",
    github: "https://github.com/sephml/image-classification-deep-models",
  },
  {
    id: "frozen-lake",
    title: "RL - Frozen Lake",
    subtitle: "Learning through exploration.",
    category: "Research",
    kind: "Algorithm & visualisation",
    image: frozen,
    tone: "blue",
    description:
      "Q-learning and SARSA for the Frozen Lake environment, with interactive heatmap visualisation and epsilon-greedy exploration.",
    technologies: ["Q-Learning", "SARSA", "OpenAI Gym", "Python"],
    source: "public",
    github: "https://github.com/devasworski/frozen_lake",
  },
  {
    id: "pommerman",
    title: "MCTS for Pommerman",
    subtitle: "Planning the next move.",
    category: "Research",
    kind: "Algorithm design",
    image: mcts,
    tone: "copper",
    description:
      "Monte Carlo tree search with RAVE, parallel search and custom heuristics for the Pommerman multi-agent game environment.",
    technologies: ["Java", "MCTS", "RAVE", "Game AI"],
    source: "research",
  },
];

export const projectCategories = [
  "All work",
  "AI systems",
  "Applications",
  "Research",
];
export function filterProjects(category) {
  return category === "All work"
    ? projects
    : projects.filter((project) => project.category === category);
}
