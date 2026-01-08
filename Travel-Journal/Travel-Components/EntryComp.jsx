export default function (Props) {
  return (
    <aside>
      <menu>
        <img src={Props.img} alt={Props.alt} className={Props.className} />
      </menu>
      <article className="journal-entry">
        <div className="main-image-container">
          <span>{Props.country}</span>
          <a href={Props.googleMapsLink}>View on Google Maps</a>
          <h2>{Props.title}</h2>
          <h4>{Props.dates}</h4>
          <p>{Props.paragraph}</p>
        </div>
      </article>
    </aside>
  );
}
