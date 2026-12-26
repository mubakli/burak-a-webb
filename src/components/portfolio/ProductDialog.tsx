"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, X } from "lucide-react";
import Tags from "@/components/common/Tags";
import type { ShowcaseProduct } from "@/data/products";

type ProductDialogProps = {
  product: ShowcaseProduct;
  reducedMotion: boolean;
  onClose: () => void;
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProductDialog({
  product,
  reducedMotion,
  onClose,
}: ProductDialogProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const mediaCount = product.media.length;
  const current = product.media[activeIndex] ?? product.media[0];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % mediaCount);
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((prev) => (prev - 1 + mediaCount) % mediaCount);
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mediaCount, onClose]);

  const showPrev = () => setActiveIndex((prev) => (prev - 1 + mediaCount) % mediaCount);
  const showNext = () => setActiveIndex((prev) => (prev + 1) % mediaCount);

  return (
    <motion.div
      className="product-dialog-backdrop"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.18 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-dialog-title"
        className="product-dialog"
        layoutId={reducedMotion ? undefined : `product-card-${product.id}`}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
        }
      >
        <div className="product-dialog-header">
          <div className="product-dialog-title-group">
            <h2 id="product-dialog-title">{product.title}</h2>
            {product.status && (
              <span
                className={
                  product.status === "Live"
                    ? "status-pill status-pill-live"
                    : "status-pill"
                }
              >
                {product.status}
              </span>
            )}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="dialog-icon-button"
            onClick={onClose}
            aria-label={`Close ${product.title} details`}
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>

        <div className="product-dialog-scroll">
          <div className="product-stage">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              sizes="(max-width: 960px) 92vw, 900px"
            />
          </div>

          <div className="product-stage-nav">
            <p className="product-stage-caption">
              {current.alt} ({activeIndex + 1} / {mediaCount})
            </p>
            <div className="product-stage-controls">
              <button
                type="button"
                className="dialog-icon-button"
                onClick={showPrev}
                aria-label="Previous screenshot"
              >
                <ChevronLeft aria-hidden="true" size={20} />
              </button>
              <button
                type="button"
                className="dialog-icon-button"
                onClick={showNext}
                aria-label="Next screenshot"
              >
                <ChevronRight aria-hidden="true" size={20} />
              </button>
            </div>
          </div>

          <div className="product-thumbs" role="group" aria-label="Screenshots">
            {product.media.map((item, index) => (
              <button
                key={item.src}
                type="button"
                className="product-thumb-btn"
                aria-pressed={index === activeIndex}
                aria-label={`Show ${item.alt}`}
                onClick={() => setActiveIndex(index)}
              >
                <Image src={item.src} alt="" fill sizes="84px" />
              </button>
            ))}
          </div>

          <div className="product-dialog-meta">
            <div className="product-dialog-story">
              <p className="product-dialog-hook">{product.hook}</p>
              <p>{product.story}</p>
              <ul className="bullet-list">
                {product.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {product.role && (
                <div className="product-dialog-role">
                  <p className="fact-label">My part</p>
                  <p>{product.role}</p>
                </div>
              )}
            </div>

            <div className="product-dialog-side">
              <Tags items={product.techStack} />
              <div className="button-row">
                {product.liveUrl && (
                  <a
                    href={product.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="button-primary"
                  >
                    Open live product <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                )}
                {product.sourceUrl && (
                  <a
                    href={product.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="button-secondary"
                  >
                    <Github aria-hidden="true" size={16} />
                    {product.sourceLabel ?? "Source"}
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
