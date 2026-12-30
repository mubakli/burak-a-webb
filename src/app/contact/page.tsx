import type { Metadata } from "next";
import PageHeader from "@/components/common/PageHeader";
import ContactForm from "@/components/contact/ContactForm";
import { siteConfig } from "@/data/portfolio";
import "../inner-pages.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Full-Stack Developer Burak Asarcikli about software development roles and product engineering work.",
  alternates: { canonical: "/contact" },
};

const contactLinks = [
  { label: "LinkedIn", href: siteConfig.linkedin },
  { label: "GitHub", href: siteConfig.github },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        lead="I am open to full-stack engineering roles and conversations with teams building production web applications."
      />

      <div className="page-flow shell">
        <div className="inner-contact inner-section">
          <section aria-labelledby="direct-contact">
            <h2 id="direct-contact">Email</h2>
            <a className="inner-email" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            <p className="inner-availability">
              {siteConfig.availability} · {siteConfig.workModes}
            </p>

            <ul className="inner-contact-links" role="list">
              {contactLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer">
                    <strong>{label}</strong>
                    <span>{href.replace(/^https:\/\/(www\.)?/, "")}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={siteConfig.cv.english} download>
                  <strong>CV</strong>
                  <span>Download English CV (PDF)</span>
                </a>
              </li>
            </ul>
          </section>

          <section aria-labelledby="send-message">
            <h2 id="send-message">Send a message</h2>
            <ContactForm />
          </section>
        </div>
      </div>
    </>
  );
}
