import { skillGroups } from "@/data/portfolio";

const usage: Partial<Record<(typeof skillGroups)[number]["title"], string>> = {
  Languages: "C# at Fabrikod, TypeScript at Fuyabe, Python for phishing detection",
  "Backend & data": "Document management at Fabrikod, university preferences at Fuyabe, shared expenses in Splitable",
  Frontend: "React and Next.js at Fabrikod, Next.js at Fuyabe, Tailwind CSS on the university club site",
  Delivery: "Docker, GitHub Actions, Linux and Azure at Fuyabe, Nginx on Hotel Survey",
  "AI & data processing": "LLM API for site sync, PyTorch and scikit-learn for phishing detection",
  "Basic knowledge": "Kotlin in the scheduling platform",
};

export default function SkillsGrid() {
  return (
    <table role="table" className="inner-skills" aria-labelledby="technical-skills">
      <thead role="rowgroup">
        <tr role="row">
          <th scope="col">Group</th>
          <th scope="col">Technologies</th>
          <th scope="col">Where I used them</th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {skillGroups.map(({ title, items }) => (
          <tr role="row" key={title}>
            <th role="rowheader" scope="row">{title}</th>
            <td role="cell">{items.join(", ")}</td>
            <td role="cell">{usage[title]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
