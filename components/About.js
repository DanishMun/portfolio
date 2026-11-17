import { path, skills } from "../lib/content";

// The path so far, shown as a ruler: one mark per step.
export default function About() {
  return (
    <section className="section" id="about">
      <h2 className="section-title">
        <span className="mono">04</span> About
      </h2>

      <div className="about-grid">
        <div className="about-text">
          <p>
            I'm Danish, a full stack developer in Espoo. I build web applications from start
            to finish: the interface, the APIs, the data, the tests and the deployment. I work
            mainly with JavaScript and TypeScript, and I pick up new frameworks quickly when a
            project needs them.
          </p>
          <p>
            I start from the user's problem, not the tool: find one real problem, solve it
            in the simplest code I can explain, test it, ship it. Before I wrote code I worked
            as a designer, which helps me make complex tools clear.
          </p>

          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="mono">{s.group}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ol className="ruler" aria-label="Timeline">
          {path.map((step) => (
            <li key={step.year}>
              <span className="year">{step.year}</span>
              <span className="step">{step.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
