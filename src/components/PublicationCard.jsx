import "./PublicationCard.css";

export default function PublicationCard({ pub, index }) {
  return (
    <div className="pub-card">
      <div className="pub-number">{String(index + 1).padStart(2, "0")}</div>
      <div className="pub-content">
        <div className="pub-meta">
          <span className="pub-journal">{pub.journal}</span>
          {pub.if && <span className="pub-if">IF: {pub.if}</span>}
          <span className="pub-year">{pub.year}</span>
        </div>
        <h3 className="pub-title">{pub.title}</h3>
        <p className="pub-authors">{pub.authors}</p>
        {pub.doi && (
          <a href={pub.doi} target="_blank" rel="noreferrer" className="pub-doi">
            {pub.doi.replace("https://doi.org/", "doi: ")} ↗
          </a>
        )}
      </div>
    </div>
  );
}
