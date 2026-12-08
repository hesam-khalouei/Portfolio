import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export default function ImageLightbox() {
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    const handleImageClick = (event) => {
      const image = event.target.closest('img');

      if (!image) return;

      // فقط تصاویر داخل پورتفولیو
      if (!image.closest('.portfolio-app')) return;

      // جلوگیری از باز شدن مجدد مودال
      if (image.closest('.image-lightbox')) return;

      // امکان مستثنا کردن تصاویر خاص
      if (image.closest('[data-no-lightbox]')) return;

      event.preventDefault();
      event.stopPropagation();

      setActiveImage({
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
      <div className="image-lightbox__content">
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

        <img
          className="image-lightbox__image"
          src={activeImage.src}
          alt={activeImage.alt}
          onClick={(event) => event.stopPropagation()}
        />
      </div>
    </div>,
    document.body,
  );
}
