export default function ProjectCard({
  number,
  category,
  image,
  imageAlt,
  title,
  description,
  imageFit = 'contain',
}) {
  return (
    <article className="ds-project-card">
      <div className="ds-project-card__top">
        <span className="ds-project-card__number">{number}</span>
        <span className="ds-project-card__category">{category}</span>
      </div>

      <div className={`ds-project-card__media ds-project-card__media--${imageFit}`}>
        <img src={image} alt={imageAlt} loading="lazy" />
      </div>

      <div className="ds-project-card__body">
        <div className="ds-project-card__copy">
          <span className="ds-project-card__type">SELECTED PROJECT</span>
          <h3>{title}</h3>
          {description ? <p>{description}</p> : null}
        </div>
        <span className="ds-project-card__arrow" aria-hidden="true">↗</span>
      </div>
    </article>
  );
}
