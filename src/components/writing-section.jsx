import { articles, linkedinPost, mediumProfile, publications } from "../data/portfolio";

const fmt = (iso) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export default function WritingSection() {
  return (
    <section id="writing" className="writing block" aria-labelledby="writing-title">
      <div className="block-head">
        <h2 id="writing-title">Field notes</h2>
        <p>Things I&apos;ve written on Medium about spatial SQL, coordinates, projections and putting data on a map.</p>
      </div>
      <ol className="notes">
        {articles.map((a) => (
          <li key={a.href} className="note">
            <p className="note-meta"><time dateTime={a.date}>{fmt(a.date)}</time><span>{a.tag}</span></p>
            <h3><a className="note-link" href={a.href} target="_blank" rel="noreferrer">{a.title}</a></h3>
            <p>{a.text}</p>
            <span className="note-read" aria-hidden="true">Read on Medium</span>
          </li>
        ))}
      </ol>
      <p className="writing-more">
        <a href={mediumProfile} target="_blank" rel="noreferrer">All posts on Medium</a>
        <a href={linkedinPost.href} target="_blank" rel="noreferrer">My post on LinkedIn ({linkedinPost.date})</a>
      </p>

      <div className="publications">
        <h3>Publications</h3>
        <ol>
          {publications.map((p) => (
            <li key={p.title}>
              <p className="pub-title">{p.title}</p>
              <p className="pub-venue">{p.venue}</p>
              {p.href && <a className="pub-link" href={p.href} target="_blank" rel="noreferrer">Show publication</a>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
