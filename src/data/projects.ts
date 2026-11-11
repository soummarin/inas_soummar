// Single source of truth for all projects.
// Set `featured: true` + `featuredOrder` to control the 4 cards shown on the home page.

export type ProjectCategory = "Computer Vision" | "NLP" | "ML" | "Generative AI";

export type Project = {
  slug: string;
  title: string;
  tag: string;
  category: ProjectCategory;
  description: string;
  details: {
    problem: string;
    approach: string;
    results: string[];
  };
  stack: string[];
  github: string;
  featured: boolean;
  featuredOrder?: number;
};

export const PROJECTS: Project[] = [
  {
    slug: "quizor",
    title: "Quizor (Pocket OMR)",
    tag: "Computer Vision",
    category: "Computer Vision",
    description:
      "MCQ grading from a phone photo — custom OMR dataset, YOLOv8m-seg sheet segmentation (99.5% mAP@50), 2K-param CNN bubble classifier (98.4% accuracy), and a full-stack mobile + web app.",
    details: {
      problem:
        "Manual MCQ grading is time-consuming and error-prone. The goal was to automate exam grading from a single phone photo, handling real-world sheet distortion and handwritten student identifiers.",
      approach:
        "Built a custom OMR dataset from scratch, then trained a YOLOv8m-seg model for answer-sheet segmentation and a lightweight 2K-parameter CNN for bubble classification. A 3-CNN ensemble handles handwritten names and IDs. A FastAPI backend (JWT auth, Docker) exposes the pipeline to React web and Flutter mobile clients.",
      results: [
        "YOLOv8m-seg sheet segmentation: 99.5% mAP@50",
        "2K-parameter CNN bubble classifier: 98.4% test accuracy",
        "3-CNN ensemble for handwritten name and ID recognition",
        "FastAPI backend with JWT authentication and Docker deployment",
        "React web app + Flutter mobile app for automatic grading",
      ],
    },
    stack: ["YOLOv8", "PyTorch", "OpenCV", "CNN", "FastAPI", "React", "Flutter", "Docker", "JWT"],
    github: "https://github.com/pocket-omr",
    featured: true,
    featuredOrder: 1,
  },
  {
    slug: "deepguard",
    title: "DeepGuard – Malicious URL Detection",
    tag: "ML · Cybersecurity",
    category: "ML",
    description:
      "Benchmarked 11 ML algorithms across 5 attack scenarios on 79 lexical URL features. LightGBM reached 98.7% F1 with a 0.33% false-positive rate. Deployed as a Flask REST API with a real-time dashboard.",
    details: {
      problem:
        "Malicious URLs (phishing, malware, defacement, spam) are a primary attack vector. Detecting them in real time purely from URL syntax — without visiting the page — is challenging at low false-positive rates.",
      approach:
        "Engineered 79 lexical URL features and benchmarked 11 ML algorithms (Logistic Regression, SVM, Random Forest, XGBoost, LightGBM, and others) across 5 attack scenarios. Deployed the best model as a Flask REST API backed by a real-time web dashboard.",
      results: [
        "LightGBM: 98.7% F1-score (5-class classification)",
        "0.33% false-positive rate across 5 attack categories",
        "11 ML algorithms benchmarked on 79 lexical URL features",
        "Deployed as Flask REST API with real-time web dashboard",
      ],
    },
    stack: ["Python", "LightGBM", "XGBoost", "scikit-learn", "Flask", "Pandas"],
    github: "https://github.com/soummarin/url_detector",
    featured: true,
    featuredOrder: 2,
  },
  {
    slug: "text-summarization",
    title: "Text Summarization with Transformers",
    tag: "NLP · Transformers",
    category: "NLP",
    description:
      "Fine-tuned BART-large-CNN on 7K CNN/DailyMail articles (ROUGE-2 0.213, +89% over TF-IDF baseline). Flan-T5 → BART cascade comparison. Streamlit PDF summarizer published on Hugging Face.",
    details: {
      problem:
        "Automatic abstractive summarization of long documents requires models that go beyond simple extraction. The challenge was fine-tuning large transformer models efficiently and handling documents exceeding the model's context window.",
      approach:
        "Fine-tuned BART-large-CNN on 7K CNN/DailyMail articles and compared it with a Flan-T5 → BART cascade. Built a Streamlit PDF summarizer using map-reduce chunking for long documents, then published the model on Hugging Face.",
      results: [
        "ROUGE-2: 0.213 (+89% improvement over TF-IDF baseline)",
        "Fine-tuned BART-large-CNN on 7K CNN/DailyMail articles",
        "Flan-T5 → BART cascade comparison",
        "Streamlit PDF summarizer with map-reduce for long documents",
        "Published on Hugging Face",
      ],
    },
    stack: ["Python", "PyTorch", "Hugging Face", "BART", "Flan-T5", "Streamlit"],
    github: "https://github.com/soummarin/NLP_project",
    featured: true,
    featuredOrder: 3,
  },
  {
    slug: "ai-colorization",
    title: "AI Image Colorization",
    tag: "Generative AI · Computer Vision",
    category: "Generative AI",
    description:
      "Compared 3 conditional-GAN architectures (UNet, ResUNet + CBAM attention, scaled UNet) on COCO 2017. Deployed the most stable 16.7M-parameter model as a Streamlit web app.",
    details: {
      problem:
        "Automatic colorization of grayscale images requires models that learn realistic color distributions across diverse scenes. Conditional GANs are well-suited but vary significantly in architecture, training stability, and output quality.",
      approach:
        "Designed and compared 3 conditional-GAN architectures — a standard UNet, a ResUNet with CBAM attention, and a scaled UNet — trained on COCO 2017 (7K–8K images). Evaluated image quality, training stability, and colorization realism, then deployed the most stable model as a Streamlit web app.",
      results: [
        "3 conditional-GAN architectures evaluated (UNet, ResUNet + CBAM, scaled UNet)",
        "Trained on COCO 2017 (7K–8K training images)",
        "Best model: 16.7M parameters, deployed as Streamlit web app",
      ],
    },
    stack: ["Python", "PyTorch", "OpenCV", "Conditional GANs", "CBAM", "Streamlit", "COCO 2017"],
    github: "https://github.com/soummarin/AI_colorization",
    featured: true,
    featuredOrder: 4,
  },
  {
    slug: "meteorite-mining",
    title: "Meteorite Pattern Mining & Type Prediction",
    tag: "ML · Data Mining",
    category: "ML",
    description:
      "Cleaned ~45K meteorite records; mined 676 association rules (avg. confidence 0.84, lift 4.4) comparing Apriori, Eclat and FP-Growth. Flask + Streamlit app with interactive maps.",
    details: {
      problem:
        "The NASA Meteorite Landings dataset (~45K records) contains missing values, outliers, and no geographic context. The goal was to discover patterns in meteorite types and build a predictor from physical and geographic features.",
      approach:
        "Cleaned and enriched the dataset with outlier capping, GeoPandas country/continent joins, and feature engineering. Mined association rules comparing Apriori, Eclat, and FP-Growth algorithms. Built a type predictor using mass, period, and continent features, deployed as a Flask + Streamlit app with interactive maps.",
      results: [
        "~45K records cleaned and enriched with geographic features",
        "676 association rules mined (avg. confidence 0.84, avg. lift 4.4)",
        "Apriori, Eclat and FP-Growth algorithms compared",
        "Meteorite type predictor from mass, period and continent",
        "Flask + Streamlit app with interactive Plotly maps",
      ],
    },
    stack: ["Python", "scikit-learn", "GeoPandas", "Pandas", "Flask", "Streamlit", "Plotly"],
    github: "https://github.com/soummarin/MINI_PROJET_ML",
    featured: false,
  },
  {
    slug: "drowsiness-detection",
    title: "Drowsiness Detection",
    tag: "Computer Vision",
    category: "Computer Vision",
    description:
      "Real-time driver fatigue detection using facial landmark analysis and Eye Aspect Ratio (EAR) tracking with OpenCV and Dlib.",
    details: {
      problem:
        "Driver drowsiness is a major cause of road accidents. The goal was to detect eye closure and fatigue in real time from a standard camera feed.",
      approach:
        "Used Dlib for facial landmark detection and computed the Eye Aspect Ratio (EAR) to flag prolonged eye closure. OpenCV handles video capture and display with real-time alerting.",
      results: [
        "Real-time eye closure and drowsiness detection",
        "Facial landmark-based EAR computation via Dlib",
      ],
    },
    stack: ["Python", "OpenCV", "Dlib", "Computer Vision"],
    github: "https://github.com/soummarin/Drowsiness_Detection",
    featured: false,
  },
  {
    slug: "sinadiag",
    title: "SinaDiag",
    tag: "Healthcare AI · ML",
    category: "ML",
    description:
      "Medical diagnosis assistance system using predictive machine learning models for clinical decision support.",
    details: {
      problem:
        "Clinical decision support tools can help practitioners surface relevant predictive insights from patient data, reducing diagnostic uncertainty.",
      approach:
        "Applied classification algorithms to medical datasets to build a diagnosis assistance system with a decision-support interface.",
      results: [
        "Machine learning models for medical diagnosis assistance",
        "Clinical decision-support functionality",
      ],
    },
    stack: ["Python", "scikit-learn", "Machine Learning", "Healthcare AI"],
    github: "https://github.com/soummarin/SinaDiag",
    featured: false,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured).sort(
  (a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99),
);
