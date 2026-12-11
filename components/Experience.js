import { experience } from "../lib/content";

export default function Experience() {
  return (
    <section className="section section-small" id="experience">
      <h2 className="section-title">
        <span className="mono">03</span> Experience
      </h2>
      <p className="section-lead">Agency development and client design work behind the projects above.</p>
      <ol className="services">
        {experience.map((item, i) => (
          <li key={item.title}>
            <span className="mono">{String.fromCharCode(97 + i)}</span>
            <h3>{item.title}</h3>
            <p><strong>{item.meta}</strong><br />{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
