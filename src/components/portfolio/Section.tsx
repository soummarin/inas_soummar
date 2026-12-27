import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
  headingLevel: Heading = "h2",
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  headingLevel?: "h1" | "h2";
}) {
  return (
    <section id={id} className={`relative py-16 md:py-20 ${className}`}>
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        {(eyebrow || title || description) && (
          <div className="mb-10 md:mb-12">
            {eyebrow && (
              <div className="flex items-center gap-3.5 mb-4">
                <span className="accent-mono text-xs">{eyebrow}</span>
                <span
                  className="flex-1 h-px bg-border"
                  aria-hidden="true"
                  style={{ maxWidth: "120px" }}
                />
              </div>
            )}
            {title && (
              <Heading className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
                {title}
              </Heading>
            )}
            {description && (
              <p className="mt-3.5 text-muted-foreground text-base leading-relaxed max-w-xl">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
