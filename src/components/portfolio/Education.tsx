import { Section } from "./Section";

const education = [
  {
    degree: "Engineering Degree in Computer Science, AI & Data Science",
    school: "ESI-SBA — École Supérieure en Informatique de Sidi Bel Abbès",
    period: "2022 – 2027",
    note: "Final year, graduating 2027",
  },
  {
    degree: "Baccalaureate in Mathematics",
    school: "Algerian National Baccalaureate",
    period: "2022",
    note: "Grade: 16.67 / 20",
  },
];

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background.">
      <div className="space-y-0 divide-y divide-border">
        {education.map((edu) => (
          <div
            key={edu.degree}
            className="py-8 grid md:grid-cols-[1fr_auto] gap-4 md:gap-8 items-start"
          >
            <div>
              <h3 className="font-display text-xl md:text-2xl text-foreground leading-snug">
                {edu.degree}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{edu.school}</p>
            </div>
            <div className="text-right shrink-0">
              <div className="font-mono text-sm text-primary">{edu.period}</div>
              <div className="mt-1 font-mono text-xs text-muted-foreground">{edu.note}</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
