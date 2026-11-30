import { honors, languages, skillGroups } from "../data/portfolio";

export default function ToolboxSection() {
  return (
    <section id="toolbox" className="toolbox block" aria-labelledby="toolbox-title">
      <div className="block-head">
        <h2 id="toolbox-title">What I pack for the trip</h2>
        <p>The tools and languages I use every day, and a few things I&apos;m proud of.</p>
      </div>
      <div className="toolbox-grid">
        {skillGroups.map((group, i) => (
          <section key={group.label} className={`suitcase suitcase--${i}`} aria-labelledby={`sk-${i}`}>
            <span className="suitcase-handle" aria-hidden="true" />
            <h3 id={`sk-${i}`}>{group.label}</h3>
            <ul className="stickers">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        ))}
        <section className="suitcase suitcase--lang" aria-labelledby="sk-lang">
          <span className="suitcase-handle" aria-hidden="true" />
          <h3 id="sk-lang">Languages</h3>
          <dl className="lang-list">
            {languages.map((l) => <div key={l.name}><dt>{l.name}</dt><dd>{l.level}</dd></div>)}
          </dl>
        </section>
      </div>
      <div className="honors">
        <h3>Awards and scholarships</h3>
        <ul>{honors.map((h) => <li key={h}>{h}</li>)}</ul>
      </div>
    </section>
  );
}
