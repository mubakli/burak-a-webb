import Image from "next/image";
import { pixelFont } from "@/app/fonts";
import type { Shot } from "@/data/moreProjects";

function ShotWindow({ shot, lead }: { shot: Shot; lead: boolean }) {
  return (
    <figure className="shot">
      <figcaption className="program-title"><span>{shot.title}</span></figcaption>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={1000}
        height={526}
        sizes={lead ? "(max-width: 1240px) 92vw, 1000px" : "(max-width: 760px) 92vw, 560px"}
      />
    </figure>
  );
}

/** Real screenshots, each in a window of the same old computer. */
export default function ProjectShots({ shots, phones }: { shots: readonly Shot[]; phones?: readonly Shot[] }) {
  if (shots.length === 0) return null;
  const odd = shots.length % 2 === 1;

  return (
    <section className={`shots ${pixelFont.variable}`} aria-labelledby="shots-heading">
      <h2 id="shots-heading">On the screen</h2>
      <div className="shots-grid" data-odd={odd}>
        {shots.map((shot, index) => (
          <ShotWindow key={shot.src} shot={shot} lead={odd && index === 0} />
        ))}
      </div>
      {phones && (
        <>
          <h3>And in your pocket</h3>
          <div className="shots-phones">
            {phones.map(({ src, title, alt }) => (
              <figure key={src}>
                <Image src={src} alt={alt} width={535} height={1000} sizes="(max-width: 760px) 30vw, 260px" />
                <figcaption>{title}</figcaption>
              </figure>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
