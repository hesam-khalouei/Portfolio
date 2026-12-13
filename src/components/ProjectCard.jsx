import { useCallback, useEffect, useRef, useState } from 'react';

function MacbookPreview({ image, alt }) {
  const scrollRef = useRef(null);
  const [hasMoreContent, setHasMoreContent] = useState(false);

  const updateScrollState = useCallback(() => {
    const element = scrollRef.current;
    if (!element) return;

    const canScroll = element.scrollHeight > element.clientHeight + 2;
    const isAtBottom =
      element.scrollTop + element.clientHeight >= element.scrollHeight - 2;

    setHasMoreContent(canScroll && !isAtBottom);
  }, []);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;

    updateScrollState();

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(element);

    const imageElement = element.querySelector('img');
    if (imageElement) observer.observe(imageElement);

    return () => observer.disconnect();
  }, [updateScrollState]);

  return (
    <div className="ewano-impact__preview">
      <div className="ewano-impact__macbook">
        <div
          className={`ewano-impact__macbook-screen ${
            hasMoreContent ? 'ewano-impact__macbook-screen--has-more' : ''
          }`}
        >
          <div
            ref={scrollRef}
            className="ewano-impact__landing-scroll"
            onScroll={updateScrollState}
          >
            <img
              src={image}
              alt={alt}
              loading="lazy"
              onLoad={updateScrollState}
            />
          </div>
        </div>

        <img
          className="ewano-impact__macbook-frame"
          src="/images/ewano/macbook-mockup.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
      </div>

      <div className="ewano-impact__scroll-cue" aria-hidden="true">
        <span className="ewano-impact__scroll-cue-icon">
          <i />
          <i />
        </span>
        <span>برای مشاهده ادامه، اسکرول کنید</span>
      </div>
    </div>
  );
}

export default function ProjectCard({
  number,
  category,
  image,
  imageAlt,
  title,
  description,
  imageFit = 'contain',
  scrollableImage = false,
}) {
  return (
    <article className="ds-project-card">
      <div className="ds-project-card__top">
        <span className="ds-project-card__number">{number}</span>
        <span className="ds-project-card__category">{category}</span>
      </div>

      {scrollableImage ? (
        <MacbookPreview image={image} alt={imageAlt} />
      ) : (
        <div
          className={`ds-project-card__media ds-project-card__media--${imageFit}`}
        >
          <img src={image} alt={imageAlt} loading="lazy" />
        </div>
      )}

      <div className="ds-project-card__body">
        <div className="ds-project-card__copy">
          <span className="ds-project-card__type">SELECTED PROJECT</span>
          <h3>{title}</h3>
          {description ? <p>{description}</p> : null}
        </div>

        <span className="ds-project-card__arrow" aria-hidden="true">
          ↗
        </span>
      </div>
    </article>
  );
}
