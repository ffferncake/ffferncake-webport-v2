"use client";
import Image from "next/image";
import { useState } from "react";
import { projectFilters, projects } from "../data/portfolio";

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const count = (f) => (f === "All" ? projects.length : projects.filter((p) => p.category === f).length);

  return (
    <section id="projects" className="projects block" aria-labelledby="projects-title">
      <div className="block-head">
        <h2 id="projects-title">Postcards from projects</h2>
        <p>Maps, monitoring tools, mobile field apps and 3D on the web — plus the designs behind some of them.</p>
      </div>
      <div className="filters" role="group" aria-label="Filter projects">
        {projectFilters.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f} <span>{count(f)}</span>
          </button>
        ))}
      </div>
      <ul className="postcards">
        {shown.map((p, i) => {
          const primary = p.link || p.github;
          return (
            <li key={p.title} className="postcard" style={{ "--tilt": `${((i % 3) - 1) * 0.8}deg` }}>
              <div className="postcard-photo">
                <Image src={p.image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
              </div>
              <div className="postcard-body">
                <p className="postcard-tag">{p.category} · {p.stack}</p>
                <h3>{primary ? <a href={primary} target="_blank" rel="noreferrer" className="postcard-link">{p.title}</a> : p.title}</h3>
                <p>{p.text}</p>
                {(p.link || p.github) && (
                  <p className="postcard-actions">
                    {p.link && <a href={p.link} target="_blank" rel="noreferrer">Open</a>}
                    {p.github && <a href={p.github} target="_blank" rel="noreferrer">Code on GitHub</a>}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
