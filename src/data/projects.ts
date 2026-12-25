// Single source of truth for all projects. The array order is the display order everywhere:
// site, CV and GitHub profile. The first four appear on the home page.

export type ProjectCategory =
  "NLP & RAG" | "Computer Vision" | "Machine Learning" | "Data Engineering" | "Quantum";

export type ProjectLink = { label: string; url: string };

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  tag: string;
  categories: ProjectCategory[];
  year: string;
  description: string;
  /** Only set when the work was shared. */
  role?: string;
  metric: { value: string; label: string };
  problem: string;
  approach: string;
  architecture: string[];
  results: string[];
  limitations: string[];
  stack: string[];
  images: ProjectImage[];
  links: ProjectLink[];
  demoUrl?: string;
};

const GITHUB = "https://github.com/soummarin";

export const PROJECTS: Project[] = [
  {
    slug: "sinadiag",
    title: "SinaDiag",
    tag: "Healthcare AI · Full stack",
    categories: ["Machine Learning", "Computer Vision", "NLP & RAG"],
    year: "2026",
    description:
      "Clinical decision-support prototype: a React and FastAPI platform with symptom prediction, chest X-ray classification, explanations and a bilingual RAG assistant.",
    metric: { value: "0.976", label: "ROC-AUC, chest X-ray NORMAL vs PNEUMONIA" },
    problem:
      "A prediction alone is not useful to a clinician. The interface also has to show which symptoms drove the result, where the reference text comes from, and what the model cannot do.",
    approach:
      "I built the web portal, the API and the ML pipeline. A Random Forest maps 132 symptoms to 41 conditions and explains each result by removing one symptom at a time. A PyTorch EfficientNet-B3 classifies chest X-rays. A French/English assistant extracts symptoms from free text and retrieves guidance from a 41-disease knowledge base.",
    architecture: [
      "React and TypeScript portal",
      "FastAPI with JWT, roles and rate limiting",
      "Random Forest, EfficientNet-B3 and TF-IDF retrieval",
      "Ollama or Gemini, with a deterministic fallback",
      "SQLite records",
    ],
    results: [
      "EfficientNet-B3: 93.91% accuracy and 0.9763 ROC-AUC on 624 test images (NORMAL vs PNEUMONIA)",
      "69 automated tests: 61 backend and 8 frontend",
      "The API and notebooks share one 132-feature schema, checked with SHA-256",
    ],
    limitations: [
      "Research prototype, not clinically validated and not a medical device",
      "The symptom dataset is synthetic: 4,920 rows contain only 304 unique patterns, so its scores do not reflect clinical accuracy",
      "Random Forest scores are uncalibrated vote shares",
    ],
    stack: [
      "React",
      "TypeScript",
      "FastAPI",
      "PyTorch",
      "scikit-learn",
      "RAG",
      "SQLite",
      "Docker",
      "GitHub Actions",
    ],
    images: [
      {
        src: "/projects/sinadiag-consultation.webp",
        alt: "SinaDiag consultation page with selected symptoms, the top five predictions and symptom contributions",
        caption: "Consultation: top five predictions with the contribution of each symptom.",
        width: 1440,
        height: 877,
      },
      {
        src: "/projects/sinadiag-assistant.webp",
        alt: "SinaDiag assistant showing detected symptoms, ranked hypotheses and retrieved guidance",
        caption: "Assistant: detected symptoms, ranked hypotheses and retrieved guidance.",
        width: 1440,
        height: 937,
      },
    ],
    links: [
      { label: "Code", url: `${GITHUB}/SinaDiag` },
      {
        label: "X-ray notebook",
        url: `${GITHUB}/SinaDiag/blob/main/notebooks/sinadiag_02_vision_cnn.ipynb`,
      },
    ],
  },
  {
    slug: "hotel-chatbot",
    title: "Hotel Chatbot",
    tag: "RAG · Multilingual",
    categories: ["NLP & RAG"],
    year: "2026",
    description:
      "Multi-hotel concierge that answers in French, English and Arabic from each hotel's own documents, with separate data for every hotel.",
    metric: { value: "3", label: "languages, with right-to-left Arabic" },
    problem:
      "One chatbot serving several hotels must never mix their information, and it should say so when the documents do not contain the answer.",
    approach:
      "Each hotel has its own configuration, theme and ChromaDB collection. Retrieval filters by hotel ID and checks the results again before they reach the prompt. Chunks below a similarity threshold are dropped, and out-of-scope questions, booking confirmations and prompt-injection attempts get a fixed reply instead of generated text.",
    architecture: [
      "React and TypeScript chat with per-hotel themes",
      "FastAPI and session checks",
      "Multilingual MiniLM embeddings",
      "One ChromaDB collection per hotel",
      "Local LLM through Ollama",
    ],
    results: [
      "Tests check that neither hotel can retrieve the other's knowledge",
      "A session opened with one hotel is refused by another (HTTP 403)",
      "Arabic questions retrieve answers from French documents",
      "If the LLM is offline, the API returns retrieved passages instead of failing",
    ],
    limitations: [
      "The default 1B-parameter model can be imprecise on nuanced Arabic questions",
      "Retrieval is dense only, with no keyword search",
      "Designed for a single server process; one of the two hotels is fictional demo data",
    ],
    stack: [
      "React",
      "TypeScript",
      "FastAPI",
      "LangChain",
      "ChromaDB",
      "Hugging Face",
      "Ollama",
      "SQLite",
      "Pytest",
    ],
    images: [],
    links: [
      { label: "Code", url: `${GITHUB}/hotel-chatbot` },
      {
        label: "Isolation tests",
        url: `${GITHUB}/hotel-chatbot/blob/main/tests/test_knowledge_isolation.py`,
      },
    ],
  },
  {
    slug: "quizor",
    title: "Quizor (Pocket OMR)",
    tag: "Computer Vision · Full stack",
    categories: ["Computer Vision"],
    year: "2025–2026",
    description:
      "MCQ grading from a phone photo: the system reads the student's handwritten name and filled bubbles, then returns a grade to web and mobile apps.",
    role: "Co-developed an end-to-end MCQ grading system, contributing across the FastAPI backend, the React and Flutter interfaces, and the computer vision models.",
    metric: { value: "98.4%", label: "test accuracy, bubble classifier" },
    problem:
      "Grading paper MCQs by hand is slow, and optical scanners are expensive. A phone photo is cheap, but it brings shadows, perspective and handwriting.",
    approach:
      "The API straightens the sheet with OpenCV, finds bubbles with YOLOv8 and classifies each one with a small CNN. A MobileNetV3 reads the handwritten name, which is then matched to the class list. Uncertain or double-marked answers go to the teacher for review. On the modelling side, I contributed to training and comparing models.",
    architecture: [
      "Flutter camera app and React exam builder",
      "FastAPI, PostgreSQL and MinIO",
      "OpenCV page correction",
      "YOLOv8 bubble detection and CNN classification",
      "MobileNetV3 name reading and class-list matching",
    ],
    results: [
      "Bubble classifier with about 2,000 parameters: 98.4% accuracy on 674 test bubbles",
      "YOLOv8m-seg experiment for locating sheet regions: 99.5% box mAP@50",
      "Printable question, answer and correction sheets, plus Excel export of grades",
    ],
    limitations: [
      "The published API locates sheet regions with OpenCV, not with the YOLOv8m-seg experiment",
      "The bubble score is per bubble, not per graded exam",
      "The test set is small and comes from the project's own answer sheets",
    ],
    stack: ["PyTorch", "YOLOv8", "OpenCV", "FastAPI", "PostgreSQL", "React", "Flutter", "Docker"],
    images: [
      {
        src: "/projects/quizor-questions.webp",
        alt: "Quizor web app question editor with choices and marked correct answers",
        caption: "Web app: writing questions and marking the correct answers.",
        width: 1440,
        height: 762,
      },
      {
        src: "/projects/quizor-grid-sheet.webp",
        alt: "Printable Quizor answer sheet with name boxes, bubbles and a QR code",
        caption: "Printable answer sheet with name boxes, bubbles and a QR code.",
        width: 1440,
        height: 765,
      },
    ],
    links: [
      { label: "Backend", url: `${GITHUB}/pocket-omr-backend` },
      { label: "Mobile", url: `${GITHUB}/pocket-omr-mobile` },
      { label: "Web", url: `${GITHUB}/pocket-omr-frontend` },
    ],
  },
  {
    slug: "deep-rl-dqn",
    title: "Deep RL: DQN & Extensions",
    tag: "Reinforcement Learning",
    categories: ["Machine Learning"],
    year: "2026",
    description:
      "A controlled study of DQN, Double DQN and Dueling DQN on CartPole, LunarLander, Pong and a custom Gymnasium environment.",
    metric: { value: "99", label: "controlled training runs" },
    problem:
      "Reinforcement learning results depend heavily on the seed and the training budget. I wanted to measure what each part of DQN contributes under identical conditions.",
    approach:
      "I implemented the agents in PyTorch and ran 36 ablation runs, 36 extension runs and 27 runs on TreasureGrid, a grid world I built with three variants. Every variant shares the same budget, three seeds and held-out evaluation episodes. Random and shortest-path baselines give context to the scores.",
    architecture: [
      "Gymnasium environments and TreasureGrid",
      "Replay buffer and target network",
      "Standard and dueling networks",
      "Shared training budgets and seeds",
      "Greedy evaluation and bias measurement",
    ],
    results: [
      "On TreasureGrid-v1, Double DQN reached a 100% success rate; standard DQN reached 0%",
      "Double DQN paths there were 1.03 times the shortest possible length",
      "Without experience replay, the LunarLander evaluation score fell from 226.1 to −63.5",
    ],
    limitations: [
      "Only three seeds, so many differences stay within the variation between seeds",
      "Pong was trained for 300,000 steps and is not solved",
      "Dueling networks have about twice the head parameters, which affects the comparison",
    ],
    stack: ["Python", "PyTorch", "Gymnasium", "NumPy", "Pytest", "GitHub Actions"],
    images: [
      {
        src: "/projects/drl-treasuregrid-v1.webp",
        alt: "Return and success rate on TreasureGrid-v1 for DQN, Double DQN and Dueling DQN",
        caption: "TreasureGrid-v1: return and success rate during training, over three seeds.",
        width: 1190,
        height: 390,
      },
      {
        src: "/projects/drl-cartpole-q-values.webp",
        alt: "Predicted Q-values on CartPole, which grow far beyond the theoretical limit without a target network",
        caption: "CartPole: Q-values grow far past the theoretical limit without a target network.",
        width: 889,
        height: 390,
      },
    ],
    links: [
      { label: "Code", url: `${GITHUB}/deep-rl-dqn-experiments` },
      {
        label: "Report (PDF)",
        url: `${GITHUB}/deep-rl-dqn-experiments/blob/main/reports/research_report.pdf`,
      },
    ],
  },
  {
    slug: "streampulse",
    title: "StreamPulse",
    tag: "Data Engineering",
    categories: ["Data Engineering"],
    year: "2026",
    description:
      "Streaming e-commerce analytics pipeline with Kafka, Spark, dbt, Airflow and PostgreSQL, served by FastAPI and a React dashboard.",
    metric: { value: "5", label: "event topics plus a dead-letter queue" },
    problem:
      "Real event streams contain duplicates, late events and invalid records. The pipeline has to handle them without losing data or counting it twice.",
    approach:
      "A seeded generator publishes events to Kafka, including invalid and late ones. Spark Structured Streaming validates, de-duplicates and aggregates them in one-minute windows with a ten-minute watermark. Invalid records go to a dead-letter topic. dbt builds the reporting tables and Airflow schedules quality checks and reconciliation.",
    architecture: [
      "Seeded event generator",
      "Kafka topics",
      "Spark Structured Streaming",
      "PostgreSQL and dbt",
      "FastAPI and React dashboard",
    ],
    results: [
      "CI builds the Docker images and runs unit, API, Spark and PostgreSQL tests",
      "Tests check that schemas match across the generator, Spark, dbt, the API and the frontend",
      "Database writes are idempotent, so a restart does not duplicate rows",
    ],
    limitations: [
      "The full Docker stack has not been run end to end yet",
      "The live Kafka round trip and dbt inside Airflow are still untested",
      "Events are simulated",
    ],
    stack: [
      "Kafka",
      "Spark",
      "dbt",
      "Airflow",
      "PostgreSQL",
      "FastAPI",
      "React",
      "Docker",
      "GitHub Actions",
    ],
    images: [],
    links: [
      { label: "Code", url: `${GITHUB}/streampulse` },
      { label: "Architecture", url: `${GITHUB}/streampulse/blob/main/docs/architecture.md` },
    ],
  },
  {
    slug: "quantum",
    title: "Quantum Simulation",
    tag: "QKD · QAOA",
    categories: ["Quantum"],
    year: "2026",
    description:
      "Two NumPy simulators: quantum key distribution with an eavesdropper (quantum-shield), and feature selection with QAOA (Quantum-Feature-Selection).",
    metric: { value: "127", label: "unit tests in quantum-shield" },
    problem:
      "Quantum projects are easy to oversell. I wanted simulations whose results can be checked against theory, exact solutions and classical baselines.",
    approach:
      "quantum-shield simulates the BB84, B92 and E91 protocols with channel noise and an intercept-resend attack. Quantum-Feature-Selection writes feature selection as a QUBO, solves it with a QAOA circuit simulated in NumPy, and compares it with exact enumeration and classical methods.",
    architecture: [
      "NumPy state-vector simulator",
      "QKD protocols, noise and attack",
      "QUBO and QAOA circuit",
      "Exact and classical baselines",
      "Statistical analysis",
    ],
    results: [
      "Measured error rate under a full attack: 24.96%, against 25% in theory",
      "366 of 366 cross-checks against Qiskit and Qiskit Aer passed for quantum-shield",
      "QAOA found the exact optimum on all 10 data splits, on a small 8-variable problem",
    ],
    limitations: [
      "Everything runs on a classical simulator, not on quantum hardware",
      "No quantum advantage: exact enumeration finds the same feature subset faster",
      "quantum-shield stops before error correction and never produces a usable secret key",
    ],
    stack: ["Python", "NumPy", "Qiskit", "scikit-learn", "SciPy"],
    images: [
      {
        src: "/projects/quantum-qber.webp",
        alt: "Quantum bit error rate rising linearly with interception probability, matching theory",
        caption:
          "quantum-shield: the measured error rate follows theory as interception increases.",
        width: 1440,
        height: 520,
      },
      {
        src: "/projects/quantum-feature-selection.webp",
        alt: "ROC-AUC of QAOA feature selection compared with classical methods over ten splits",
        caption:
          "Quantum-Feature-Selection: test ROC-AUC against classical methods, over ten splits.",
        width: 1440,
        height: 563,
      },
    ],
    links: [
      { label: "quantum-shield", url: `${GITHUB}/quantum-shield` },
      { label: "Quantum-Feature-Selection", url: `${GITHUB}/Quantum-Feature-Selection` },
    ],
  },
  {
    slug: "deepguard",
    title: "DeepGuard",
    tag: "ML · Cybersecurity",
    categories: ["Machine Learning"],
    year: "2025–2026",
    description:
      "Malicious URL detection: 11 algorithms compared on 79 URL features, with a Flask API and a web interface.",
    metric: { value: "97.6%", label: "weighted F1, LightGBM, 5 classes, duplicates removed" },
    problem:
      "Phishing, malware, spam and defacement links can be flagged from the URL alone, before anyone opens the page. False alarms must stay rare.",
    approach:
      "I trained 11 classifiers on ISCX-URL2016 features and served them through a Flask API with a web interface. A later check showed that 32.5% of the 5-class test rows also appeared in training, so LightGBM was evaluated again without duplicates.",
    architecture: [
      "79 URL features",
      "Imputation and scaling",
      "11 classifiers, 5 scenarios",
      "Flask API",
      "Web interface",
    ],
    results: [
      "LightGBM without duplicates: 97.6% weighted F1 and 0.63% mean false-positive rate on 5,391 test URLs",
      "11 algorithms compared across 5 scenarios",
      "Web interface to scan a URL and compare models",
    ],
    limitations: [
      "The original scores were higher because of duplicate rows; the model comparison still uses that split",
      "Only LightGBM has been evaluated again without duplicates",
      "The dataset dates from 2016, so recent attacks may look different",
    ],
    stack: ["Python", "LightGBM", "XGBoost", "scikit-learn", "Flask", "Plotly", "Docker"],
    images: [
      {
        src: "/projects/deepguard-features.webp",
        alt: "DeepGuard feature analysis page showing the 15 most important URL features",
        caption: "Feature analysis: the 15 most important URL features for the Random Forest.",
        width: 1400,
        height: 760,
      },
    ],
    links: [{ label: "Code", url: `${GITHUB}/url_detector` }],
  },
  {
    slug: "text-summarization",
    title: "Text Summarization",
    tag: "NLP · Transformers",
    categories: ["NLP & RAG"],
    year: "2025–2026",
    description:
      "BART fine-tuned on CNN/DailyMail articles, with a Streamlit app that summarizes long PDFs in chunks.",
    role: "Co-developed the training notebook and the Streamlit app.",
    metric: { value: "0.213", label: "ROUGE-2 on 500 test articles" },
    problem:
      "Long documents do not fit in the model's input window, and a summary needs a score before it can be trusted.",
    approach:
      "The notebook fine-tunes facebook/bart-large-cnn on 4,000 articles and scores it with ROUGE and BLEU. The app extracts text from a PDF, splits it into overlapping chunks, summarizes each one and joins the results.",
    architecture: [
      "PDF or pasted text",
      "Overlapping token chunks",
      "Fine-tuned BART",
      "Joined summary",
      "PDF report",
    ],
    results: [
      "ROUGE-1 0.449, ROUGE-2 0.213 and ROUGE-L 0.309 on 500 test articles",
      "Handles PDFs longer than the model's 1,024-token limit",
    ],
    limitations: [
      "The base model was already trained on CNN/DailyMail; the gain from fine-tuning has not been measured yet",
      "Chunk summaries are joined without a final rewriting step",
    ],
    stack: ["Python", "PyTorch", "Hugging Face", "BART", "Streamlit"],
    images: [],
    links: [
      { label: "Code", url: `${GITHUB}/NLP_project` },
      { label: "Notebook", url: `${GITHUB}/NLP_project/blob/main/nlp_project.ipynb` },
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.slice(0, 4);
