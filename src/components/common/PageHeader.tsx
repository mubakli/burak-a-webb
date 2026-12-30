import { ViewTransition, type ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  lead?: string;
  /** Small line above the title, such as where a project was built. */
  context?: string;
  /** Buttons or links under the lead. */
  children?: ReactNode;
  /** A picture on the right; the text takes the full width without it. */
  aside?: ReactNode;
};

/** The green band that opens every page except the home page. */
export default function PageHeader({ title, lead, context, children, aside }: PageHeaderProps) {
  return (
    <ViewTransition name="page-band" share="band" default="none">
    <header className="page-band">
      <div className={aside ? "shell page-band-inner page-band-split" : "shell page-band-inner"}>
        <div>
          {context && <p className="page-band-context">{context}</p>}
          <h1>{title}</h1>
          {lead && <p className="page-band-lead">{lead}</p>}
          {children && <div className="page-band-actions">{children}</div>}
        </div>
        {aside}
      </div>
    </header>
    </ViewTransition>
  );
}
