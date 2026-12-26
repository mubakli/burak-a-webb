import type { Metadata } from "next";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Full-Stack Developer Burak Asarcikli about software development roles and product engineering work.",
  alternates: { canonical: "/contact" },
};

const contactLinks = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/burak-asarcikli",
    href: siteConfig.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/mubakli",
    href: siteConfig.github,
    icon: Github,
    external: true,
  },
] as const;

export default function ContactPage() {
  return (
    <div className="page-flow shell">
      <header className="page-hero">
        <h1 className="page-h1">Contact</h1>
        <p className="lead-copy">
          I am open to full-stack engineering roles and conversations with teams
          building production web applications.
        </p>
        <p className="muted-meta">
          {siteConfig.availability} · {siteConfig.workModes}
        </p>
      </header>

      <div className="contact-layout">
        <section className="card" aria-label="Direct contact links">
          <div className="contact-links-list">
            {contactLinks.map(({ label, value, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="contact-link-card"
              >
                <span className="contact-link-left">
                  <span className="contact-link-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="contact-link-label">{label}</span>
                    <span className="contact-link-value">{value}</span>
                  </span>
                </span>
                <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            ))}

            <a href={siteConfig.cv.english} download className="contact-link-card">
              <span className="contact-link-left">
                <span className="contact-link-icon" aria-hidden="true">
                  <Download size={18} />
                </span>
                <span>
                  <span className="contact-link-label">Curriculum vitae</span>
                  <span className="contact-link-value">Download English CV (PDF)</span>
                </span>
              </span>
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
        </section>

        <section className="card" aria-label="Send a message">
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
