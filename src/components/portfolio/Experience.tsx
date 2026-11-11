import { Section } from "./Section";

const experience = [
  {
    role: "Intern — Information Systems & Data Management",
    org: "CAAR (Compagnie Algérienne des Assurances et Réassurances)",
    period: "September 2025",
    bullets: [
      "Worked with the ORASS insurance management system to organize, verify and track operational information related to insurance contracts and customer records.",
      "Contributed to information management and document organization within the agency.",
      "Gained insight into data quality, information systems and business processes in the insurance sector.",
    ],
  },
  {
    role: "Finance Department Member",
    org: "Alphabit Club · ESI-SBA",
    period: "2024 – Present",
    bullets: ["Managed event budgets and prepared financial reports for student club activities."],
  },
  {
    role: "Marketing & Visual Creation",
    org: "Ingenuims Club · ESI-SBA",
    period: "2024 – 2025",
    bullets: ["Created visual content and photography for student events."],
  },
];

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience & Activities" title="Where I've contributed.">
      <div className="space-y-0 divide-y divide-border">
        {experience.map((exp) => (
          <div key={exp.role} className="py-10 grid md:grid-cols-[1fr_200px] gap-6 items-start">
            <div>
              {/* Role */}
              <h3 className="font-display text-xl md:text-2xl text-foreground leading-snug">
                {exp.role}
              </h3>
              {/* Org */}
              <div className="mt-1.5 text-sm text-muted-foreground">{exp.org}</div>

              {/* Bullets */}
              <ul className="mt-5 space-y-2">
                {exp.bullets.map((b, bi) => (
                  <li key={bi} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                    <span className="text-primary mt-1 shrink-0 font-mono text-xs">▸</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* Period — right aligned */}
            <div className="md:text-right">
              <span className="font-mono text-xs text-primary">{exp.period}</span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
