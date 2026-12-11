import { services } from "../lib/content";

// What I build, in the words people search for. Laid out as a numbered list,
// like the parts list on a design sheet.
export default function Services() {
  return (
    <section className="section section-small" id="services">
      <h2 className="section-title">
        <span className="mono">06</span> What I bring to a team
      </h2>
      <p className="section-lead">
        The combination I can contribute from day one: engineering, commerce knowledge and design judgement.
      </p>

      <ol className="services">
        {services.map((service, i) => (
          <li key={service.title}>
            <span className="mono">{String.fromCharCode(97 + i)}</span>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
