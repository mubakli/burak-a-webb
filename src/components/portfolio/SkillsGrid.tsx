import { skillGroups } from "@/data/portfolio";
import Tags from "@/components/common/Tags";

export default function SkillsGrid() {
  return (
    <div className="skills-grid">
      {skillGroups.map((group) => (
        <section className="card skill-group" key={group.title}>
          <h3>{group.title}</h3>
          <Tags items={group.items} />
        </section>
      ))}
    </div>
  );
}
