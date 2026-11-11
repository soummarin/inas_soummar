import { Section } from "./Section";

const skillGroups = [
  {
    name: "AI & Machine Learning",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "Generative AI (Conditional GANs)",
      "Association Rule Mining",
      "PyTorch",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "Hugging Face",
      "OpenCV",
      "YOLOv8",
    ],
  },
  {
    name: "Programming",
    skills: ["Python", "SQL", "Java", "JavaScript", "TypeScript", "Dart"],
  },
  {
    name: "Data & Big Data",
    skills: [
      "PySpark",
      "Apache Spark (RDD, Spark SQL, MLlib)",
      "Hadoop",
      "Apache Airflow",
      "ETL",
      "Data Warehousing",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Power BI",
      "Plotly",
    ],
  },
  {
    name: "Dev & Tools",
    skills: [
      "FastAPI",
      "Flask",
      "Streamlit",
      "React",
      "Next.js",
      "Flutter",
      "Django",
      "Node.js",
      "Spring Boot",
      "Docker",
      "Git",
      "AWS (EC2, S3)",
      "Postman",
    ],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical Skills"
      title="A focused AI-first stack."
      description="The technologies I use to design, build and ship intelligent systems."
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

      {/* Marquee strip */}
      <div className="mt-16 relative overflow-hidden border-y border-border py-5">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        <div className="flex animate-marquee whitespace-nowrap gap-10 font-mono text-xs text-muted-foreground/50">
          {[...Array(2)].map((_, ri) => (
            <div key={ri} className="flex gap-10 shrink-0">
              {skillGroups
                .flatMap((g) => g.skills.slice(0, 3))
                .map((t, ti) => (
                  <span key={`${ri}-${ti}`}>{t}</span>
                ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
