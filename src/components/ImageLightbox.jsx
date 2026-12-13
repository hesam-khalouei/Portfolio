import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export default function ImageLightbox() {
  const [activeImage, setActiveImage] = useState(null);
  const [showScrollHint, setShowScrollHint] = useState(false);

  useEffect(() => {
    const handleImageClick = (event) => {
      const target = event.target;

      if (!(target instanceof Element)) return;
      if (!target.closest('.portfolio-app')) return;
      if (target.closest('.image-lightbox')) return;
      if (target.closest('[data-no-lightbox]')) return;

      const macbook = target.closest('.ewano-impact__macbook');

      if (macbook) {
        const landingImage = macbook.querySelector(
          '.ewano-impact__landing-scroll img',
        );

        const frameImage = macbook.querySelector(
          '.ewano-impact__macbook-frame',
        );

        if (!landingImage || !frameImage) return;

        event.preventDefault();
        event.stopPropagation();

        setShowScrollHint(true);

        setActiveImage({
          type: 'macbook',
          landingSrc: landingImage.currentSrc || landingImage.src,
          landingAlt: landingImage.alt || 'Portfolio preview',
          frameSrc: frameImage.currentSrc || frameImage.src,
        });

        return;
      }

      const image = target.closest('img');

      if (!image) return;

      event.preventDefault();
      event.stopPropagation();

      setShowScrollHint(false);

      setActiveImage({
        type: 'image',
        src: image.currentSrc || image.src,
        alt: image.alt || 'Portfolio image',
      });
    };

    document.addEventListener('click', handleImageClick, true);

    return () => {
      document.removeEventListener('click', handleImageClick, true);
    };
  }, []);

  useEffect(() => {
    if (!activeImage) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveImage(null);
        setShowScrollHint(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImage]);

  const closeLightbox = () => {
    setActiveImage(null);
    setShowScrollHint(false);
  };

  if (!activeImage) return null;

  return createPortal(
    <div
      className="image-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="نمایش تصویر بزرگ"
      onClick={closeLightbox}
    >
      <div
        className={`image-lightbox__content ${
          activeImage.type === 'macbook'
            ? 'image-lightbox__content--macbook'
            : ''
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="image-lightbox__close"
          aria-label="بستن تصویر"
          onClick={closeLightbox}
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {activeImage.type === 'macbook' ? (
          <div className="image-lightbox__macbook">
            <div className="ewano-impact__macbook">
              <div className="ewano-impact__macbook-screen">
                <div
                  className="ewano-impact__landing-scroll"
                  onScroll={() => setShowScrollHint(false)}
                >
                  <img
                    src={activeImage.landingSrc}
                    alt={activeImage.landingAlt}
                  />
                </div>
              </div>

              <img
                className="ewano-impact__macbook-frame"
                src={activeImage.frameSrc}
                alt=""
                aria-hidden="true"
              />
            </div>

            {showScrollHint && (
              <div className="image-lightbox__scroll-hint">
                <span className="image-lightbox__scroll-arrows">
                  <i />
                  <i />
                </span>

                <span className="image-lightbox__scroll-copy">
                  <strong>برای مشاهده ادامه صفحه اسکرول کنید</strong>
                  <small>SCROLL TO EXPLORE</small>
                </span>
              </div>
            )}
          </div>
        ) : (
          <img
            className="image-lightbox__image"
            src={activeImage.src}
            alt={activeImage.alt}
          />
        )}
      </div>
    </div>,
    document.body,
  );
}
