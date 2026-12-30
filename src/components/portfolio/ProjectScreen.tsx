import { ViewTransition } from "react";
import ScreenPicture from "./ScreenPicture";

/** A computer from the home page photo, seen straight on. It grows into the project page. */
export default function ProjectScreen({ slug }: { slug: string }) {
  return (
    <ViewTransition name={`screen-${slug}`} share="screen" default="none">
      <span className="project-screen">
        <ScreenPicture slug={slug} part="screen" />
      </span>
    </ViewTransition>
  );
}
