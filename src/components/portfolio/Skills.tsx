import { Section } from "./Section";

// Every skill listed here is used in a public repository.
const skillGroups = [
  {
    name: "Machine Learning & AI",
    skills: [
      "PyTorch",
      "scikit-learn",
      "XGBoost and LightGBM",
      "Hugging Face Transformers",
      "RAG (LangChain, ChromaDB)",
      "Computer vision (OpenCV, YOLOv8)",
      "Explainability (SHAP, Grad-CAM)",
      "Reinforcement learning (Gymnasium)",
    ],
  },
  {
    name: "Languages",
    skills: ["Python", "SQL", "TypeScript", "JavaScript", "Dart"],
  },
  {
    name: "Data Engineering",
    skills: [
      "Apache Spark (PySpark)",
      "Apache Kafka",
      "Apache Airflow",
      "dbt",
      "PostgreSQL",
      "SQLite",
    ],
  },
  {
    name: "Applications & Tools",
    skills: [
      "FastAPI",
      "Flask",
      "Streamlit",
      "React",
      "Flutter",
      "Docker",
      "Git",
      "GitHub Actions",
    ],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical Skills"
      title="Tools I use."
      description="Each one is used in at least one of my public repositories."
    >
      {/* 4-column typographic layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        {skillGroups.map((group) => (
          <div key={group.name}>
            {/* Group name — amber mono */}
            <div className="accent-mono mb-5">{group.name}</div>

            {/* Skills — flowing typographic list */}
            <ul className="space-y-2.5">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="text-sm text-muted-foreground leading-snug hover:text-foreground transition-colors duration-150"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
