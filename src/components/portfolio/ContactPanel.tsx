"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

type ContactPanelProps = {
  heading?: string;
  description?: string;
};

export default function ContactPanel({
  heading = "Have a problem worth working on?",
  description = "Open to full-stack engineering roles and conversations with teams shipping production web software.",
}: ContactPanelProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="contact-panel" aria-labelledby="contact-panel-heading">
      <div className="contact-panel-copy">
        <h2 id="contact-panel-heading">{heading}</h2>
        <p>{description}</p>
        <p className="contact-panel-email">{siteConfig.email}</p>
      </div>

      <div className="contact-panel-actions">
        <button type="button" className="button-ghost" onClick={handleCopy}>
          {copied ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
          {copied ? "Copied" : "Copy email"}
        </button>
        <Link href="/contact" className="button-light">
          Contact me <ArrowRight aria-hidden="true" size={16} />
        </Link>
        <span className="sr-only" aria-live="polite">
          {copied ? "Email copied to clipboard" : ""}
        </span>
      </div>
    </section>
  );
}
