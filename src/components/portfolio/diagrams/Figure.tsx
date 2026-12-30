type FigureProps = {
  title: string;
  caption: string;
  children: React.ReactNode;
};

export default function Figure({ title, caption, children }: FigureProps) {
  return (
    <figure className="figure">
      <figcaption>
        <h2>{title}</h2>
        <p>{caption}</p>
      </figcaption>
      <div className="figure-drawing">{children}</div>
    </figure>
  );
}
