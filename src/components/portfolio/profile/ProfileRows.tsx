import Link from "next/link";

type Row = {
  title: string;
  detail: string;
  href?: string;
};

export default function ProfileRows({ rows }: { rows: readonly Row[] }) {
  return (
    <ul className="profile-rows" role="list">
      {rows.map(({ title, detail, href }) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{detail}</p>
          {href && <Link href={href} aria-label={`Read about ${title}`}>Read more</Link>}
        </li>
      ))}
    </ul>
  );
}
