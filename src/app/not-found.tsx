import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="page-flow shell">
      <section className="card not-found-card" aria-labelledby="not-found-title">
        <p className="muted-meta">404</p>
        <h1 id="not-found-title" className="page-h1">
          Page not found
        </h1>
        <p className="body-copy">
          The page you asked for does not exist or may have moved. You can head
          back to the home page or browse selected work instead.
        </p>
        <div className="button-row">
          <Link href="/" className="button-primary">
            <ArrowLeft aria-hidden="true" size={16} /> Back to home
          </Link>
          <Link href="/projects" className="button-secondary">
            See my work <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
