// Single source of truth for all projects. The array order is the display order everywhere:
// site, CV and GitHub profile. The first four appear on the home page.

export type ProjectCategory =
  | "NLP & RAG"
  | "Computer Vision"
  | "Machine Learning"
  | "Data Engineering"
  | "Data Analysis"
  | "Quantum";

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
  /** Caption of the recording in public/demos/<slug>.mp4, with a <slug>.webp poster. */
  demo?: string;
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
    demo: "Recorded locally with invented patients and without an external LLM.",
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
    demo: "Answers about a fictional hotel, from its own document, with a small local model. Waiting time is cut.",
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
    demo: "Three sheets graded in one real API call. The sheets were filled by a script with invented students, and the page around the API was made for the recording.",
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
    slug: "graph-based-intrusion-detection",
    title: "GraphGuard AI",
    tag: "Graph ML · Cybersecurity",
    categories: ["Machine Learning"],
    year: "2026",
    description:
      "Network intrusion detection with graph neural networks: a controlled comparison with classical models, and a web platform to analyse traffic and explain each alert.",
    metric: { value: "0.997", label: "PR-AUC (GAT) on web attacks never seen in training" },
    problem:
      "Intrusion detectors often score near 100% because the test data looks like the training data. The real question is whether seeing the network as a graph helps to find attacks the model has never met.",
    approach:
      "Each minute of traffic becomes a graph: addresses are nodes and flows are edges. I compare GCN, GraphSAGE and GAT with classical models on the same held-out flows, including whole attack families removed from training. A simple rule that knows the attacker's address serves as a control. The same code runs in the web platform.",
    architecture: [
      "CIC-IDS2017 flows, cleaned and split by whole minutes",
      "One directed graph per minute, without addresses as model inputs",
      "Nine classifiers and three anomaly detectors",
      "SHAP and GNNExplainer, with a test of each explanation",
      "FastAPI, PostgreSQL and a 13-page React interface",
    ],
    results: [
      "PR-AUC on unseen web attacks, mean of 3 seeds: 0.997 for GAT, 0.918 for Random Forest and 0.890 for XGBoost",
      "150 binary and 27 multiclass runs, saved in the repository",
      "Trained models and a demo file are included, so the platform runs without training",
    ],
    limitations: [
      "One address attacks one server in all the data, and the simple address rule already reaches 0.986 on the same test",
      "When a port scan is spread over 256 addresses, GAT falls from 0.988 to 0.742",
      "Alert thresholds do not carry over: the graph models rank an unseen port scan well but miss most of it",
      "Only three of the eight CIC-IDS2017 files were used, and nothing was tested on live traffic",
    ],
    stack: [
      "Python",
      "PyTorch Geometric",
      "scikit-learn",
      "XGBoost",
      "SHAP",
      "FastAPI",
      "PostgreSQL",
      "React",
      "TypeScript",
    ],
    demo: "The platform on its included demo file: GAT detection, the network graph, one explanation and the model comparison. Waiting time is cut.",
    images: [
      {
        src: "/projects/intrusion-graph.webp",
        alt: "Network graph of one minute of traffic with the attacking addresses in orange",
        caption: "One minute of traffic as a graph. Addresses with malicious flows are orange.",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/intrusion-comparison.webp",
        alt: "PR-AUC of ten methods on unseen web attacks, with GAT first",
        caption: "Every model on the same unseen web attacks, including the control rule.",
        width: 1440,
        height: 900,
      },
    ],
    links: [{ label: "Code", url: `${GITHUB}/graph-based-intrusion-detection` }],
  },
  {
    slug: "doculens",
    title: "DocuLens",
    tag: "Document AI · Full stack",
    categories: ["NLP & RAG", "Computer Vision"],
    year: "2026",
    description:
      "Local-first document intelligence: reads invoices, receipts, orders, contracts and claims in English, French and Arabic, and shows where on the page every value was found.",
    metric: { value: "0.77", label: "F1 on 80 unseen US contracts" },
    problem:
      "Tools that extract data from documents often send every page to a paid service and return values without saying where they came from. Checking the result then takes as long as typing it.",
    approach:
      "DocuLens runs on one laptop and treats checking as the main task. Digital PDFs are read directly, scans go through local OCR. Rules find the fields and keep the words they came from, so choosing a field highlights its source. A person corrects, approves or rejects each document, and every change stays in the history. Accuracy is measured on public documents set apart before the rules were changed.",
    architecture: [
      "React and TypeScript review workspace",
      "FastAPI with SQLAlchemy, on SQLite or PostgreSQL",
      "Separate worker with a job queue, retries and crash recovery",
      "PyMuPDF for digital PDFs, Tesseract for scans, optional ONNX reader for photos",
      "Export to Excel, CSV and JSON",
    ],
    results: [
      "F1 on 80 unseen contracts: 0.772, from 0.617 for the first version",
      "F1 on 100 photographed Egyptian receipts: 0.781 with the optional photo reader, 0.553 without it",
      "More than 570 automated tests, including browser tests that restart the application and block the network",
    ],
    limitations: [
      "Accuracy on invoices from real suppliers, on insurance claims and on Arabic documents other than receipts is not established",
      "Extraction follows rules, so a label with an unknown wording is missed",
      "Confidence scores are heuristics, not probabilities",
      "One user on one computer: there are no accounts",
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Tesseract",
      "PyMuPDF",
      "ONNX Runtime",
      "React",
      "TypeScript",
      "Playwright",
    ],
    demo: "Recorded locally at normal speed with fictional documents. The scan and the Arabic invoice were read beforehand.",
    images: [
      {
        src: "/projects/doculens-review.webp",
        alt: "DocuLens review page with a scanned claim form and the claimed amount highlighted on it",
        caption: "Review: the selected amount is highlighted on the scanned form.",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/doculens-arabic.webp",
        alt: "DocuLens review page with an Arabic invoice and its extracted fields",
        caption: "A printed Arabic invoice, with values shown right to left.",
        width: 1440,
        height: 900,
      },
    ],
    links: [{ label: "Code", url: `${GITHUB}/doculens` }],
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
    demo: "Pong: a random agent on the left, the trained Dueling DQN on the right. The middle of the game is sped up.",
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
    slug: "evolutionary-prompt-optimization",
    title: "Evolutionary Prompt Optimization",
    tag: "LLM · Research study",
    categories: ["NLP & RAG", "Machine Learning"],
    year: "2026",
    description:
      "Team study of whether a genetic algorithm can write better prompts than people do, tested on sentiment analysis with a fixed 1.5B-parameter language model.",
    role: "Team project. I ran the comparison experiments: the manual prompts, the random baseline, and the final comparison with the genetic algorithm over three seeds.",
    metric: {
      value: "+0.69",
      label: "macro F1 points over the best manual prompt, best of 3 seeds",
    },
    problem:
      "Prompts are usually written by trial and error. An automatic search is only useful if it beats both hand-written prompts and simple random search with a similar budget.",
    approach:
      "Prompts evolve through selection, crossover and mutation while the model weights stay frozen. The best prompt of each method is then compared on the same 13,468 validation sentences, with a paired McNemar test.",
    architecture: [
      "SST-2 sentences, separate splits",
      "Qwen2.5-1.5B-Instruct, frozen",
      "8 manual and 50 random prompts",
      "Genetic algorithm, 3 seeds",
      "Macro F1 and McNemar tests",
    ],
    results: [
      "Best evolved prompt: 0.9331 macro F1, against 0.9262 for the best manual prompt (p = 8.0 × 10⁻⁶)",
      "50 random prompts already reach 0.9314, and the difference with the best evolved prompt is not significant (p = 0.27)",
    ],
    limitations: [
      "Only one of the three seeds clearly beats the manual prompt",
      "One model and one dataset",
      "Scores come from the validation split; the final test set was not used",
    ],
    stack: ["Python", "PyTorch", "Hugging Face", "Qwen2.5", "Genetic Algorithm", "Pytest"],
    demo: "Animation of the saved runs: best score of each generation, then the final check on new sentences.",
    images: [
      {
        src: "/projects/evolutionary-comparison.webp",
        alt: "Bar charts comparing the best manual, random and evolved prompts",
        caption: "Best prompt of each method, on the optimization and validation sets.",
        width: 1440,
        height: 506,
      },
    ],
    links: [
      { label: "Code", url: `${GITHUB}/evolutionary-prompt-optimization` },
      {
        label: "Report",
        url: `${GITHUB}/evolutionary-prompt-optimization/blob/main/docs/member5_results_report.md`,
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
    demo: "Dashboard with generated events. For the recording they were written directly to PostgreSQL, without Kafka or Spark.",
    images: [],
    links: [
      { label: "Code", url: `${GITHUB}/streampulse` },
      { label: "Architecture", url: `${GITHUB}/streampulse/blob/main/docs/architecture.md` },
    ],
  },
  {
    slug: "quantum-shield",
    title: "Quantum Shield",
    tag: "Quantum key distribution",
    categories: ["Quantum"],
    year: "2026",
    description:
      "Simulator of quantum key distribution that shows how an eavesdropper is detected, with the BB84, B92 and E91 protocols.",
    metric: { value: "127", label: "automated tests" },
    problem:
      "In quantum key distribution, listening to the channel disturbs it. The question is how reliably this shows up when the channel is also noisy and the sample is small.",
    approach:
      "I simulate the sender, the receiver and an intercept-resend attacker on real circuits, then add channel and detector noise. The measured error rate decides whether the key is kept. Results are checked against theory and against Qiskit.",
    architecture: [
      "NumPy state-vector simulator",
      "BB84, B92 and E91 protocols",
      "Channel noise and intercept-resend attack",
      "Error rate, confidence interval and abort rule",
      "Cross-checks with Qiskit and Qiskit Aer",
    ],
    results: [
      "Measured error rate under a full attack: 24.96%, against 25% in theory",
      "366 of 366 cross-checks against Qiskit and Qiskit Aer passed",
    ],
    limitations: [
      "Everything runs on a classical simulator, not on quantum hardware",
      "It stops before error correction and never produces a usable secret key",
    ],
    stack: ["Python", "NumPy", "SciPy", "Qiskit"],
    demo: "Three real BB84 simulations: no eavesdropper, a partial attack and a full attack.",
    images: [
      {
        src: "/projects/quantum-qber.webp",
        alt: "Quantum bit error rate rising linearly with interception probability, matching theory",
        caption: "The measured error rate follows theory as interception increases.",
        width: 1440,
        height: 520,
      },
    ],
    links: [{ label: "Code", url: `${GITHUB}/quantum-shield` }],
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
    demo: "Two example URLs checked locally with the LightGBM model.",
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
    demo: "Recorded locally. Waiting time is cut.",
    images: [],
    links: [
      { label: "Code", url: `${GITHUB}/NLP_project` },
      { label: "Notebook", url: `${GITHUB}/NLP_project/blob/main/nlp_project.ipynb` },
    ],
  },
  {
    slug: "ml-model-monitoring",
    title: "ModelPulse",
    tag: "MLOps · Full stack",
    categories: ["Machine Learning", "Data Engineering"],
    year: "2026",
    description:
      "Platform that watches machine learning models after deployment: drift, performance, anomalies, SHAP explanations and alerts.",
    metric: { value: "4", label: "trained model versions monitored in the demo" },
    problem:
      "A model can keep answering while its inputs change and its quality drops. With many rows, a p-value alone also flags every feature as drifted.",
    approach:
      "Predictions arrive through REST, CSV or Kafka and are compared with reference data. A feature counts as drifted only when the change is both statistically significant and large. Performance is shown only when ground truth exists.",
    architecture: [
      "FastAPI and a monitoring worker",
      "PostgreSQL job queue and results",
      "KS, chi-square, PSI and Jensen-Shannon tests",
      "SHAP from the stored model file",
      "React dashboard, optional Kafka and Airflow",
    ],
    results: [
      "On bike demand, error more than tripled two windows before any input drifted",
      "On customer churn, an injected fault is caught as drift, then as a performance drop",
      "Drift results are tested against Evidently",
    ],
    limitations: [
      "Demo timestamps are shifted, and the churn fault is injected on purpose",
      "The Docker stack has not been run end to end yet",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "scikit-learn", "XGBoost", "SHAP", "Kafka", "React"],
    demo: "Real public datasets and trained models, with shifted dates and one fault added on purpose.",
    images: [
      {
        src: "/projects/modelpulse-overview.webp",
        alt: "ModelPulse overview with one bar per monitoring window for four model versions",
        caption: "Overview: one bar per monitoring window, taller means more severe.",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/modelpulse-drift.webp",
        alt: "ModelPulse data drift page listing drifted features and one feature distribution",
        caption: "Data drift: verdict and effect size for each feature.",
        width: 1440,
        height: 900,
      },
    ],
    links: [{ label: "Code", url: `${GITHUB}/ml-model-monitoring` }],
  },
  {
    slug: "satellite-image-analysis",
    title: "Satellite Image Analysis",
    tag: "Remote sensing · Deep learning",
    categories: ["Computer Vision", "Machine Learning"],
    year: "2026",
    description:
      "Land-cover classification from Sentinel-2 images, with spatial splits and uncertainty analysis.",
    metric: { value: "0.882", label: "macro F1, small CNN on 10 bands, mean of 3 seeds" },
    problem:
      "Neighbouring satellite patches can leak from training into test and make scores look better than they are.",
    approach:
      "Three classifiers are compared on RGB and ten-band EuroSAT images. Whole map blocks are kept for testing, and each model is trained with three seeds. Uncertainty is measured with ensembles, Monte Carlo dropout and temperature scaling.",
    architecture: [
      "EuroSAT Sentinel-2 patches",
      "Train and test split by map block",
      "Small CNN, ResNet18 and EfficientNet-B0",
      "Uncertainty analysis",
      "FastAPI and React dashboard",
    ],
    results: [
      "Ten bands beat RGB by 11.5 to 14.9 points of macro F1 for all three models",
      "On the same test patches, a random split scores 2.5 points higher than a spatial split",
      "Keeping the most certain 80% of ensemble answers cuts errors from 12.4% to 4.8%",
    ],
    limitations: [
      "Reduced training budget: 4,000 patches and 6 epochs on a CPU",
      "Segmentation and change detection are coded but not trained on real data",
      "Cloud robustness was tested with simulated clouds only",
    ],
    stack: ["Python", "PyTorch", "Sentinel-2", "FastAPI", "React", "TypeScript"],
    demo: "Two real EuroSAT test images classified by the small CNN. Waiting time is cut.",
    images: [
      {
        src: "/projects/satellite-classification.webp",
        alt: "Classification page showing a Sentinel-2 patch predicted as forest, with class probabilities",
        caption: "Classification of a real EuroSAT test patch.",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/satellite-laboratory.webp",
        alt: "Chart of macro F1 for three models with RGB and ten-band input, one mark per seed",
        caption: "Ten bands against RGB, one mark per training seed.",
        width: 1440,
        height: 900,
      },
    ],
    links: [{ label: "Code", url: `${GITHUB}/satellite-image-analysis` }],
  },
  {
    slug: "lumina-rag-assistant",
    title: "Lumina",
    tag: "RAG · Local",
    categories: ["NLP & RAG"],
    year: "2026",
    description:
      "Document assistant that answers questions about your own files and shows the passages it used. Everything runs on your machine.",
    metric: { value: "0", label: "calls to an external chat API" },
    problem:
      "Private documents should not have to leave the computer to be searched with AI, and an answer is hard to trust without its source.",
    approach:
      "PDF, Markdown and text files are split into overlapping chunks and embedded. The three closest passages are given to a small local model, and the interface shows them next to the answer.",
    architecture: [
      "Next.js chat interface",
      "FastAPI and file upload",
      "MiniLM embeddings",
      "FAISS search, top 3 passages",
      "Flan-T5 Small, on the machine",
    ],
    results: [
      "New files are indexed as soon as they are uploaded",
      "Each answer comes with its file names and retrieved passages",
    ],
    limitations: [
      "Flan-T5 Small is a very small model: an answer can be wrong even when the right passage is found",
      "Retrieval quality has not been measured",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "LangChain", "FAISS", "Hugging Face"],
    demo: "Recorded locally with the sample documents. Waiting time is cut.",
    images: [],
    links: [{ label: "Code", url: `${GITHUB}/lumina-rag-assistant` }],
  },
  {
    slug: "nutrimind-ai",
    title: "NutriMind AI",
    tag: "RAG · Multimodal",
    categories: ["NLP & RAG", "Computer Vision"],
    year: "2026",
    description:
      "Nutrition tracker that estimates a meal from a photo and answers questions from 16 nutrition guideline documents.",
    metric: { value: "92.5%", label: "expected source in the top 3, keyword search, 40 questions" },
    problem:
      "Nutrition advice from a language model needs traceable sources, and photo estimates need a way to be corrected.",
    approach:
      "The coach retrieves passages before answering and refuses medical or unsafe requests. Meal photos are analysed by Gemini, then the user corrects the portions, and the corrections are stored to measure the error.",
    architecture: [
      "React web app and Expo mobile app",
      "Gemini vision and embeddings",
      "pgvector retrieval with keyword fallback",
      "Fixed safety rules",
      "Supabase with row level security",
    ],
    results: [
      "All 10 questions that should be refused were refused, with no false refusal on 30 others",
      "Interface in English, French and Arabic",
    ],
    limitations: [
      "Retrieval was evaluated with keyword search only, not with embeddings",
      "Photo accuracy and written answers have not been measured",
      "Not medical advice",
    ],
    stack: ["React", "TypeScript", "Gemini", "RAG", "pgvector", "Supabase", "Expo"],
    demo: "Recorded locally with sample data. No AI answer is shown, because photos and the coach need a Gemini key.",
    images: [
      {
        src: "/projects/nutrimind-dashboard.webp",
        alt: "NutriMind dashboard with calories, macronutrients and streak for a sample user",
        caption: "Dashboard, with sample data.",
        width: 1440,
        height: 900,
      },
    ],
    links: [{ label: "Code", url: `${GITHUB}/nutrition-ai-app` }],
  },
  {
    slug: "quantum-combinatorial-optimization",
    title: "Quantum Combinatorial Optimization",
    tag: "QAOA · Benchmark",
    categories: ["Quantum"],
    year: "2026",
    description:
      "Reproducible benchmark of QAOA against classical solvers on Max-Cut, graph coloring, TSP and job shop.",
    metric: { value: "0.935", label: "of the optimum, QAOA depth 5, 12-vertex Max-Cut" },
    problem:
      "Quantum optimization results are often shown without strong classical baselines or fair sampling controls.",
    approach:
      "Every instance has a proven optimum. QAOA is compared with exact and heuristic solvers, and with uniform sampling at equal total shots. Noise, circuit depth, starting angles and warm starts are studied separately.",
    architecture: [
      "QUBO and Ising encodings",
      "QAOA simulated with Qiskit",
      "CP-SAT, annealing and Goemans-Williamson",
      "Recorded runs and generated report",
      "FastAPI and React dashboard",
    ],
    results: [
      "One QAOA sample averages 0.935 of the optimum, against 0.971 for greedy and 1.000 for simulated annealing",
      "With 1% two-qubit error on 8 qubits, quality peaks at depth 3",
      "The adaptive strategy is reported as a negative result",
    ],
    limitations: [
      "All quantum results are classical simulations, with no quantum hardware",
      "Instances are small and classically easy",
    ],
    stack: ["Python", "Qiskit", "OR-Tools", "SciPy", "FastAPI", "React"],
    demo: "The dashboard generates a graph and runs QAOA on a simulator. Waiting time is cut.",
    images: [
      {
        src: "/projects/qopti-overview.webp",
        alt: "Average quality of one draw for classical methods and QAOA on 12-vertex Max-Cut graphs",
        caption: "Quality of one draw over 48 Max-Cut graphs.",
        width: 1440,
        height: 900,
      },
    ],
    links: [{ label: "Code", url: `${GITHUB}/quantum-combinatorial-optimization` }],
  },
  {
    slug: "quantum-feature-selection",
    title: "Quantum Feature Selection",
    tag: "QAOA · Machine learning",
    categories: ["Quantum", "Machine Learning"],
    year: "2026",
    description:
      "Chooses the most useful features of a breast cancer dataset with a simulated QAOA circuit, and compares the result with classical methods.",
    metric: { value: "10/10", label: "data splits where QAOA found the exact optimum" },
    problem:
      "Fewer features make a model easier to read, but the number of possible subsets grows very fast. I wanted to see whether a quantum algorithm adds anything here.",
    approach:
      "Choosing 4 features out of 8 is written as a QUBO that rewards relevance and penalizes redundancy. A QAOA circuit simulated in NumPy solves it. The same splits and classifiers are used for exact enumeration, simulated annealing, mutual information and RFE.",
    architecture: [
      "Breast Cancer Wisconsin data",
      "8 candidate features from training data only",
      "QUBO and QAOA circuit",
      "Exact and classical baselines",
      "Three classifiers over ten splits",
    ],
    results: [
      "QAOA found the exact optimum on all 10 data splits, on a small 8-variable problem",
      "Average test ROC-AUC of 0.984 with 4 features, against 0.991 with all 30",
    ],
    limitations: [
      "No quantum advantage: exact enumeration finds the same subset faster",
      "Everything runs on a classical simulator, not on quantum hardware",
      "RFE, a classical method, reaches a similar ROC-AUC of 0.985",
    ],
    stack: ["Python", "NumPy", "SciPy", "scikit-learn", "pandas"],
    demo: "A real run on the simulator: the circuit is tuned step by step, then measured 1,024 times.",
    images: [
      {
        src: "/projects/quantum-feature-selection.webp",
        alt: "ROC-AUC of QAOA feature selection compared with classical methods over ten splits",
        caption: "Test ROC-AUC against classical methods, over ten splits.",
        width: 1440,
        height: 563,
      },
    ],
    links: [{ label: "Code", url: `${GITHUB}/Quantum-Feature-Selection` }],
  },
  {
    slug: "careerforge-ai",
    title: "CareerForge AI",
    tag: "LLM app · Full stack",
    categories: ["NLP & RAG"],
    year: "2026",
    description:
      "Career workspace that writes a resume from your notes, compares it with a job description and helps you practise interviews.",
    metric: { value: "120", label: "unit and database tests" },
    problem:
      "AI writing tools can invent employers, skills or numbers, which is unacceptable in a resume.",
    approach:
      "Every AI answer is checked against a schema and compared with the user's own text. Invented facts of the kinds it can detect are removed and the user is told. Keyword and structure scores are computed in code, not by the AI.",
    architecture: [
      "React and TanStack Start",
      "Text extraction in the browser",
      "LLM with schema validation",
      "Comparison with the user's text",
      "Supabase with row level security",
    ],
    results: [
      "Covers resumes, cover letters, job matching, interviews and application tracking",
      "AI requests are limited per user in the database",
    ],
    limitations: [
      "The check cannot judge every sentence, so users are asked to review the text",
      "The quality of the generated text has not been measured",
    ],
    stack: ["React", "TypeScript", "TanStack Start", "LLM", "Supabase", "Playwright"],
    demo: "Recorded locally with sample data. The AI text in the ATS result is a test stand-in; keyword and structure checks are real.",
    images: [],
    links: [{ label: "Code", url: `${GITHUB}/ai-resume-builder` }],
  },
  {
    slug: "drowsiness-detection",
    title: "DrowsyGuard",
    tag: "Computer Vision · Real time",
    categories: ["Computer Vision"],
    year: "2026",
    description:
      "Driver drowsiness detection from a webcam: it follows the eyes with facial landmarks and raises an alert when they stay closed.",
    metric: { value: "68", label: "facial landmarks followed on each frame" },
    problem:
      "A blink lasts a fraction of a second, while closed eyes for several seconds are dangerous. The system has to tell one from the other in real time.",
    approach:
      "The eye aspect ratio is computed from the landmarks around each eye and smoothed over five frames. An alert starts only when it stays under a threshold for three seconds. Two small CNNs for eyes and yawns are optional and off by default.",
    architecture: [
      "Webcam frames with OpenCV",
      "Dlib face and 68 landmarks",
      "Eye aspect ratio, smoothed",
      "Threshold and duration rule",
      "Streamlit dashboard with alerts",
    ],
    results: [
      "Live chart, alert history and sound alert on macOS",
      "Threshold and alert delay can be changed while it runs",
    ],
    limitations: [
      "The optional CNNs are not reliable yet: on the validation images, the eye model answers “open” every time and the yawn model reaches 57% accuracy",
      "The landmark method has not been evaluated on recorded drivers",
      "Needs a frontal face and good light",
    ],
    stack: ["Python", "OpenCV", "Dlib", "TensorFlow", "Streamlit"],
    images: [],
    links: [{ label: "Code", url: `${GITHUB}/Drowsiness_Detection` }],
  },
  {
    slug: "f1-podium-prediction",
    title: "F1 Podium Prediction",
    tag: "Sports ML",
    categories: ["Machine Learning"],
    year: "2026",
    description:
      "Logistic regression that estimates each driver's podium chance, published with its track record in a sports web app.",
    metric: { value: "0.245", label: "log loss before the weekend, 47 unseen races" },
    problem:
      "Sports predictions are easy to publish without a baseline or a record of past errors.",
    approach:
      "The model uses only results available before each race. It is compared with simple rules, such as championship order and starting grid, on 2025–2026 races it never saw in training.",
    architecture: [
      "Open race data from Jolpica F1",
      "Pre-race features",
      "Logistic regression",
      "Baselines and probability scores",
      "React web app",
    ],
    results: [
      "Log loss of 0.245 before the weekend, against 0.260 for championship order",
      "After qualifying, 0.215 against 0.233 for grid order",
    ],
    limitations: [
      "It does not pick more podium finishers than the simple rules",
      "Only 47 test races",
    ],
    stack: ["Python", "scikit-learn", "React", "TypeScript"],
    demo: "The sports web app that publishes the predictions, with live open data.",
    images: [
      {
        src: "/projects/f1-podium-model.webp",
        alt: "Podium probabilities for one race beside a table comparing the model with simple rules",
        caption: "Predictions for a past race, with scores against simple rules.",
        width: 1440,
        height: 900,
      },
    ],
    links: [{ label: "Code", url: `${GITHUB}/ai-sports-hub` }],
  },
  {
    slug: "image-colorization",
    title: "Image Colorization",
    tag: "Generative AI · GAN",
    categories: ["Computer Vision"],
    year: "2026",
    description:
      "Team project: an API that adds colour to black and white photos with a conditional GAN.",
    role: "Team project. The API repository was published by a teammate.",
    metric: { value: "256 px", label: "square images coloured by the generator" },
    problem:
      "A grey pixel can match many colours, so the model has to use the content of the whole image to choose a plausible one.",
    approach:
      "A U-Net generator receives the grey image and produces the colours. Skip connections keep the outlines sharp. The trained model is hosted on Hugging Face and served by a FastAPI backend.",
    architecture: [
      "Photo upload",
      "Grey image, 256 × 256",
      "U-Net generator in PyTorch",
      "FastAPI and SQLite history",
      "Docker image",
    ],
    results: ["Working API that returns the coloured image and keeps a history"],
    limitations: [
      "No quality score is published in the repository",
      "The output is limited to 256 × 256 pixels",
      "Colours are plausible guesses, not the original ones",
    ],
    stack: ["Python", "PyTorch", "Conditional GAN", "FastAPI", "Hugging Face", "Docker"],
    demo: "Five photos turned to grey, coloured by the trained model and compared with the originals. Some colours are wrong.",
    images: [],
    links: [{ label: "Code", url: `${GITHUB}/AI_colorization` }],
  },
  {
    slug: "meteorite-mlops",
    title: "Meteorite Explorer",
    tag: "MLOps · Association rules",
    categories: ["Machine Learning", "Data Analysis"],
    year: "2025–2026",
    description:
      "Team project that explores 31,926 meteorite records: association rules, a web interface with maps and a tracked training pipeline.",
    role: "Team project. I worked on the Streamlit interface, the rules API and the MLOps scripts.",
    metric: { value: "31,926", label: "meteorite records explored" },
    problem:
      "Meteorite types depend on mass, place and period in ways a table does not show. Rules make these links readable.",
    approach:
      "The API finds the most common type for a chosen year, place and mass, and shows its real share. Apriori rules support the result when one applies. A Random Forest is also trained and tracked with Weights & Biases.",
    architecture: [
      "Cleaned meteorite records",
      "Apriori association rules",
      "Rules API",
      "Streamlit interface with maps",
      "Weights & Biases tracking",
    ],
    results: [
      "The share shown is measured on the original records, and tests check it",
      "The map shows example meteorites at their recorded coordinates",
    ],
    limitations: [
      "Predicting the exact type is hard with these fields: the Random Forest reaches 26.3% accuracy on 12 classes, against 23.8% for always answering the most common one",
      "Only 43 of the 676 rules predict a type, and they cover 5 of the 12 types",
    ],
    stack: ["Python", "scikit-learn", "mlxtend", "Streamlit", "Weights & Biases"],
    demo: "Recorded locally. The percentage is the share of this type among matching meteorites. Waiting time is cut.",
    images: [],
    links: [{ label: "Code", url: `${GITHUB}/MINI_PROJET_ML` }],
  },
  {
    slug: "olympic-dashboard",
    title: "Olympic Dashboard",
    tag: "Data visualization",
    categories: ["Data Analysis"],
    year: "2025",
    description:
      "Interactive dashboard on the Paris 2024 Olympic Games, built by a team of two: medals by country, athletes, events and venues, with live filters.",
    role: "Built by two people who contributed equally to the analysis, the charts, the design and the code.",
    metric: { value: "11,113", label: "athletes in the data" },
    problem:
      "Olympic results are spread over many files. The dashboard brings them together so that a question about a country, a sport or an athlete takes a few clicks.",
    approach:
      "The data files are cleaned and joined with pandas, then shown with Plotly. The filters for country, sport, continent and medal update the charts.",
    architecture: [
      "Paris 2024 data from Kaggle",
      "Cleaning with pandas",
      "Plotly charts and maps",
      "Streamlit pages",
      "Streamlit Cloud",
    ],
    results: [
      "Four analysis pages with maps, treemaps, sunbursts and an event timeline",
      "Searchable athlete profiles, light and dark themes",
    ],
    limitations: ["Descriptive analysis only, no prediction", "Fixed data set, not live results"],
    stack: ["Python", "Streamlit", "Plotly", "pandas"],
    demo: "The pages of the dashboard.",
    images: [],
    links: [{ label: "Code", url: `${GITHUB}/olympic-dashboard` }],
    demoUrl: "https://olympic-dashboard-c2xzgvnzgtn8s2lcjofpj5.streamlit.app/",
  },
];

export const FEATURED_PROJECTS = PROJECTS.slice(0, 4);
