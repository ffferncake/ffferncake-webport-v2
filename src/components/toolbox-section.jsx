"use client";
import { useCallback, useState } from "react";
import ProofViewer from "./proof-viewer";
import { courses, honors, languages, skillGroups, testScores } from "../data/portfolio";

function CertificateIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M7 8h10M7 11h6" />
      <circle cx="16.5" cy="15.5" r="2.5" fill="var(--yellow)" />
      <path d="M15.3 17.6 14.5 21l2-1 2 1-.8-3.4" />
    </svg>
  );
}

export default function ToolboxSection() {
  const [viewing, setViewing] = useState(null);
  const close = useCallback(() => setViewing(null), []);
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
      <div className="scores">
        <h3>Language test scores</h3>
        <ul>
          {testScores.map((t) => (
            <li key={t.test}>
              <p className="score-test">{t.test}<span>{t.note}</span></p>
              <p className="score-value">{t.display}</p>
              <span className="score-bar" aria-hidden="true"><span style={{ width: `${Math.round((t.value / t.max) * 100)}%` }} /></span>
              <p className="score-meta">{t.detail} · {t.date}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="honors">
        <h3>Awards and scholarships</h3>
        <ul>
          {honors.map((h) => (
            <li key={h.text}>
              <span>{h.text}</span>
              {h.proofs && (
                <button type="button" className="proof-button" onClick={() => setViewing(h)} aria-label={`View certificate: ${h.text}`} title="View certificate">
                  <CertificateIcon />
                  {h.proofs.length > 1 && <span className="proof-count">{h.proofs.length}</span>}
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="courses">
        <h3>Courses and certificates</h3>
        <ul>
          {courses.map((c) => (
            <li key={c.href}>
              <span className="course-badge" aria-hidden="true">✓</span>
              <div>
                <p className="course-title">{c.title}</p>
                <p className="course-meta">{c.kind}, {c.issuer} · {c.date}</p>
              </div>
              <a className="course-link" href={c.href} target="_blank" rel="noreferrer">View certificate</a>
            </li>
          ))}
        </ul>
      </div>
      <ProofViewer title={viewing?.text} proofs={viewing?.proofs} onClose={close} />
    </section>
  );
}
