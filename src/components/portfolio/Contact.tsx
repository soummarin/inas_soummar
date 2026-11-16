import { Section } from "./Section";
import { Mail, Github, Linkedin, ArrowRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function Contact() {
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const payload = {
      name,
      email,
      ...(subject ? { subject } : {}),
      message,
      _subject: subject
        ? `[Portfolio] ${subject} - from ${name}`
        : `[Portfolio] Message from ${name}`,
      _replyto: email,
      _captcha: "false",
      _template: "table",
    };

    try {
      const response = await fetch("https://formsubmit.co/ajax/inassoummar05@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (result?.message && result.message.toLowerCase().includes("activation")) {
        toast.error(
          "Activation requise (une seule fois) : Regarde tes emails sur inassoummar05@gmail.com et clique sur 'Activate Form' pour débloquer l'envoi direct !",
          { duration: 10000 },
        );
        return;
      }

      if (response.ok && result?.success !== "false") {
        toast.success("Message sent successfully! I'll get back to you soon.");
        form.reset();
      } else {
        throw new Error(result?.message || "Failed to send message via form endpoint.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("Failed to send message. Please verify your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Get In Touch"
      title="Have a project in mind? Let's talk."
      description="Seeking an AI / Data Science internship starting January 2027. Open to collaborations and project discussions."
    >
      <div className="grid lg:grid-cols-5 gap-10">
        {/* Form */}
        <form onSubmit={onSubmit} className="lg:col-span-3 space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <Field label="Name" name="name" placeholder="Your name" required />
            <Field label="Email" name="email" type="email" placeholder="you@email.com" required />
          </div>
          <Field label="Subject" name="subject" placeholder="What's this about?" />
          <div>
            <label htmlFor="contact-message" className="label-mono block mb-2">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              placeholder="Tell me about your project, idea, or just say hi."
              className="w-full bg-transparent border-b border-border focus:border-primary px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none transition-colors duration-200 resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-200 disabled:opacity-50 focus-ring cursor-pointer"
          >
            {sending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending…
              </>
            ) : (
              <>
                Send message
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        {/* Info sidebar */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-5">
            <InfoRow
              icon={Mail}
              label="Email"
              value="inassoummar05@gmail.com"
              href="mailto:inassoummar05@gmail.com"
            />
            <InfoRow
              icon={Github}
              label="GitHub"
              value="github.com/soummarin"
              href="https://github.com/soummarin"
            />
            <InfoRow
              icon={Linkedin}
              label="LinkedIn"
              value="Inas Soummar"
              href="https://linkedin.com/in/inas-soummar-79b4b7432"
            />
          </div>

          <div className="pt-6 border-t border-border">
            <div className="accent-mono mb-2">Availability</div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Seeking an{" "}
              <span className="text-foreground font-medium">AI / Data Science internship</span>{" "}
              starting <span className="text-foreground font-medium">January 2027</span>.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  const id = `contact-${name}`;
  return (
    <div>
      <label htmlFor={id} className="label-mono block mb-2">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full h-10 bg-transparent border-b border-border focus:border-primary px-0 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none transition-colors duration-200"
      />
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="group flex items-center gap-4">
      <Icon className="h-4 w-4 text-primary shrink-0" />
      <div className="min-w-0">
        <div className="label-mono">{label}</div>
        <div className="mt-0.5 text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors duration-200">
          {value}
        </div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block focus-ring">
      {inner}
    </a>
  ) : (
    inner
  );
}
