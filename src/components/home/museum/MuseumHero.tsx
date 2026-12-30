"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Download } from "lucide-react";
import { experiences, siteConfig } from "@/data/portfolio";
import { exhibits, screenMotion, type Exhibit } from "./exhibits";
import { screenJustLeft } from "./lastScreen";

const ZOOM_MS = 620;

const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Moves the photo so that one screen stands straight and fills the window. */
function lookInto(room: SVGSVGElement, { slug, tilt }: Exhibit) {
  const glass = room.querySelector(`[data-screen="${slug}"] polygon`);
  if (!glass) return;
  const box = room.getBoundingClientRect();
  const target = glass.getBoundingClientRect();
  const x = target.left + target.width / 2;
  const y = target.top + target.height / 2;
  const scale = Math.max(window.innerWidth / target.width, (window.innerHeight * 0.8) / target.height);
  room.style.transformOrigin = `${x - box.left}px ${y - box.top}px`;
  room.style.transform = `translate(${window.innerWidth / 2 - x}px, ${window.innerHeight / 2 - y}px) rotate(${-tilt}deg) scale(${scale})`;
}

export default function MuseumHero() {
  preload("/museum-room.webp", { as: "image", fetchPriority: "high" });
  const router = useRouter();
  const [lit, setLit] = useState<string | null>(null);
  const [near, setNear] = useState(false);
  const [moves, setMoves] = useState(false);
  const roomRef = useRef<SVGSVGElement>(null);
  const timerRef = useRef<number | undefined>(undefined);

  // Coming back from a project: start inside its screen and step back.
  useLayoutEffect(() => {
    const room = roomRef.current;
    const from = exhibits.find(({ slug }) => slug === screenJustLeft());
    if (room && from && window.scrollY < 200 && !prefersStill()) {
      const section = room.closest<HTMLElement>(".museum");
      section?.setAttribute("data-near", "true");
      room.style.transition = "none";
      lookInto(room, from);
      room.getBoundingClientRect();
      room.style.transition = "";
      room.style.transform = "";
      window.setTimeout(() => section?.setAttribute("data-near", "false"), ZOOM_MS);
    }
    return () => window.clearTimeout(timerRef.current);
  }, []);

  // The frames wait until the page has loaded, and only run while the photo is in view.
  useEffect(() => {
    const room = roomRef.current;
    if (!room || prefersStill()) return;
    const start = () => setMoves(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    const watcher = new IntersectionObserver(([entry]) => {
      room.dataset.away = String(!entry.isIntersecting);
    });
    watcher.observe(room);
    return () => {
      window.removeEventListener("load", start);
      watcher.disconnect();
    };
  }, []);

  function enter(event: React.MouseEvent, exhibit: Exhibit) {
    // Leave "open in new tab" and friends to the browser: these are real links.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (timerRef.current !== undefined) return;

    const go = () => router.push(`/work/${exhibit.slug}`, { transitionTypes: ["enter-screen"] });
    if (!roomRef.current || prefersStill()) return go();

    setLit(exhibit.slug);
    setNear(true);
    lookInto(roomRef.current, exhibit);
    timerRef.current = window.setTimeout(go, ZOOM_MS - 60);
  }

  return (
    <section className="museum" data-near={near} aria-labelledby="museum-title">
      <div className="museum-copy">
        <h1 id="museum-title">{siteConfig.name}</h1>
        <p className="museum-intro">
          {siteConfig.role} in Istanbul, now at {experiences[0].company}. Here
          are four things I worked on.
        </p>

        <p className="museum-hint" id="museum-hint">
          The sign says don&apos;t touch the computers. Here you can.
        </p>
        <ul className="museum-list" aria-describedby="museum-hint">
          {exhibits.map((exhibit) => (
            <li key={exhibit.slug}>
              <Link
                href={`/work/${exhibit.slug}`}
                data-lit={lit === exhibit.slug}
                onClick={(event) => enter(event, exhibit)}
                onMouseEnter={() => setLit(exhibit.slug)}
                onMouseLeave={() => near || setLit(null)}
                onFocus={() => setLit(exhibit.slug)}
                onBlur={() => near || setLit(null)}
              >
                <span className="museum-label">{exhibit.label}</span>
                <ArrowRight aria-hidden="true" size={20} />
              </Link>
            </li>
          ))}
        </ul>

        <a className="museum-cv" href={siteConfig.cv.english} download>
          <Download aria-hidden="true" size={18} /> Download CV
        </a>
      </div>

      <div className="museum-room">
        <p className="sr-only">
          Photo: Burak grinning and pointing at a vintage Macintosh in a
          computer museum. Each screen in the photo shows one project.
        </p>
        {/* viewBox is the part that must stay visible; the rest of the photo fills any spare space. */}
        <svg
          ref={roomRef}
          viewBox="325 470 873 700"
          preserveAspectRatio="xMaxYMid meet"
          aria-hidden="true"
          data-focus={lit !== null}
        >
          <image href="/museum-room.webp" width="1200" height="1600" />
          {exhibits.map((exhibit, index) => (
            <a
              key={exhibit.slug}
              href={`/work/${exhibit.slug}`}
              tabIndex={-1}
              data-screen={exhibit.slug}
              data-lit={lit === exhibit.slug}
              onClick={(event) => enter(event, exhibit)}
              onMouseEnter={() => near || setLit(exhibit.slug)}
              onMouseLeave={() => near || setLit(null)}
            >
              <g className="screen-light">
                <image href={`/screens/${exhibit.slug}.webp`} {...exhibit.screen.patch} />
                {moves && <svg {...exhibit.screen.area}>
                  <image
                    className="screen-moves"
                    style={screenMotion(exhibit, 1 + index * 2.4)}
                    href={`/screens/${exhibit.slug}-moves.webp`}
                    width={exhibit.screen.area.width}
                    height={exhibit.screen.area.height * exhibit.screen.frames}
                  />
                </svg>}
              </g>
              <polygon points={exhibit.glass.join(" ")} fill="transparent" />
            </a>
          ))}
          {/* Hair, glasses and cheek, cut from the same photo, in front of the screen behind him. */}
          <image className="museum-front" href="/museum-front.webp" x="610" y="590" width="90" height="140" />
        </svg>
      </div>
    </section>
  );
}
