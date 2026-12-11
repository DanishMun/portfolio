import { projects, inProgress } from "../lib/content";
import ProjectSheet from "./ProjectSheet";

export default function Work() {
  return (
    <section className="section" id="work">
      <h2 className="section-title">
        <span className="mono">02</span> Work
      </h2>
      <p className="section-lead">
        Selected work showing full stack development, API integration, data handling, tested logic and clear technical decisions.
      </p>

      {[...projects].sort((a, b) => ["storeops", "releaseguard", "commute", "product-data", "plant-room", "silhouette", "pallet"].indexOf(a.id) - ["storeops", "releaseguard", "commute", "product-data", "plant-room", "silhouette", "pallet"].indexOf(b.id)).map((project, i) => (
        <ProjectSheet key={project.id} project={project} index={i} total={projects.length} />
      ))}

      <aside className="wip">
        <span className="mono">In progress</span>
        <h3>{inProgress.title}</h3>
        <p>{inProgress.text}</p>
      </aside>
    </section>
  );
}
