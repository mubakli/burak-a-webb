import Image from "next/image";
import { screenMotion } from "@/components/home/museum/exhibits";
import moreScreens from "@/components/home/museum/more-screens.json";
import photoScreens from "@/components/home/museum/screens.json";

type ScreenPictureProps = {
  slug: string;
  /** The whole screen, or only the program's window. */
  part: "screen" | "window";
  className?: string;
};

type FlatScreen = (typeof moreScreens)[keyof typeof moreScreens];

const screens: Record<string, FlatScreen | undefined> = { ...photoScreens, ...moreScreens };

/** The flat drawing with its small moving part on top. */
export default function ScreenPicture({ slug, part, className = "" }: ScreenPictureProps) {
  const screen = screens[slug];
  if (!screen) return null;
  const { window, steps, onScreen, onWindow, frames } = screen;
  const size = part === "screen" ? { width: 1024, height: 768 } : window;

  return (
    <span className={`screen-picture ${className}`}>
      <Image src={`/screens/${slug}-${part}.webp`} alt="" {...size} priority={part === "window"} unoptimized />
      <span style={part === "screen" ? onScreen : onWindow}>
        <Image
          className="screen-moves"
          src={`/screens/${slug}-steps.webp`}
          alt=""
          {...steps}
          style={{ ...screenMotion({ slug, screen }, part === "window" ? 1.6 : 0.3), height: `${frames * 100}%` }}
          unoptimized
        />
      </span>
    </span>
  );
}
