import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export default function ImageLightbox() {
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    const handleImageClick = (event) => {
      const target = event.target;

      if (!(target instanceof Element)) return;

      // فقط تصاویر و موکاپ‌های داخل پورتفولیو
      const portfolioElement = target.closest('.portfolio-app');
      if (!portfolioElement) return;

      // جلوگیری از باز شدن مجدد مودال
      if (target.closest('.image-lightbox')) return;

      // امکان مستثنا کردن تصاویر خاص
      if (target.closest('[data-no-lightbox]')) return;

      // تشخیص موکاپ مک‌بوک قبل از تشخیص تصویر داخلی
      const macbook = target.closest('.ewano-impact__macbook');

      if (macbook) {
        event.preventDefault();
        event.stopPropagation();

        setActiveImage({
          type: 'macbook',
        });

        return;
      }

      const image = target.closest('img');

      if (!image) return;

      event.preventDefault();
      event.stopPropagation();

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
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImage]);

  if (!activeImage) return null;

  return createPortal(
    <div
      className="image-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="نمایش تصویر بزرگ"
      onClick={() => setActiveImage(null)}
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
          onClick={() => setActiveImage(null)}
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
                <div className="ewano-impact__landing-scroll">
                  <img
                    src="/images/ewano/prestige-landing.png"
                    alt="لندینگ اعتبار پرستیژ"
                  />
                </div>
              </div>

              <img
                className="ewano-impact__macbook-frame"
                src="/images/ewano/macbook-mockup.png"
                alt=""
              />
            </div>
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
