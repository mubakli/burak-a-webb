import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-brand">
          <strong>{siteConfig.name}</strong>
          <span>Full-Stack Developer · Istanbul</span>
        </div>

        <nav className="footer-links" aria-label="Footer links">
          <a href={siteConfig.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight aria-hidden="true" size={14} />
          </a>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight aria-hidden="true" size={14} />
          </a>
          <a href={`mailto:${siteConfig.email}`}>Email</a>
          <a href={siteConfig.cv.english} download>
            CV
          </a>
          <Link href="/learning" className="footer-quiet">
            Learning lab
          </Link>
        </nav>
      </div>
    </footer>
  );
}
