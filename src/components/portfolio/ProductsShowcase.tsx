"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ProductDialog from "@/components/portfolio/ProductDialog";
import { showcaseProducts } from "@/data/products";

export default function ProductsShowcase() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prefersReducedMotion = Boolean(useReducedMotion());

  const selectedProduct =
    showcaseProducts.find((product) => product.id === selectedId) ?? null;

  const handleClose = useCallback(() => {
    const returnId = selectedId;
    setSelectedId(null);
    if (returnId) {
      window.requestAnimationFrame(() => {
        cardRefs.current[returnId]?.focus();
      });
    }
  }, [selectedId]);

  return (
    <LayoutGroup>
      <div className="products-bento">
        {showcaseProducts.map((product, index) => {
          const cover = product.media[0];
          const featured = index === 0;

          return (
            <motion.button
              key={product.id}
              ref={(el) => {
                cardRefs.current[product.id] = el;
              }}
              type="button"
              layoutId={prefersReducedMotion ? undefined : `product-card-${product.id}`}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
              }
              className={`card-interactive product-card ${
                featured ? "product-card-featured" : ""
              }`}
              onClick={() => setSelectedId(product.id)}
              aria-haspopup="dialog"
              aria-expanded={selectedId === product.id}
            >
              <span className="product-thumb-wrap">
                <span className="product-thumb">
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    sizes={
                      featured
                        ? "(max-width: 960px) 100vw, 680px"
                        : "(max-width: 960px) 100vw, 370px"
                    }
                  />
                </span>
                {product.overlayMedia && (
                  <span className="product-phone-overlay" aria-hidden="true">
                    <Image
                      src={product.overlayMedia.src}
                      alt=""
                      fill
                      sizes="130px"
                    />
                  </span>
                )}
              </span>

              <span className="product-card-body">
                <span className="product-card-top">
                  <span className="product-card-title">{product.title}</span>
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
                </span>

                <span className="product-card-hook">{product.hook}</span>

                {featured && (
                  <span className="product-card-story-preview">
                    {product.story}
                  </span>
                )}

                <span className="product-card-footer">
                  <span className="muted-meta">
                    {product.techStack.slice(0, 3).join(" · ")}
                  </span>
                  <span className="action-cue">
                    Inspect {product.media.length} screens{" "}
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </span>
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <ProductDialog
            product={selectedProduct}
            reducedMotion={prefersReducedMotion}
            onClose={handleClose}
          />
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
