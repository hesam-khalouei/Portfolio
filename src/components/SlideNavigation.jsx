export default function SlideNavigation({
  current,
  total,
  onPrevious,
  onNext,
}) {
  return (
    <div className="slide-navigation">
      <div className="slide-counter" dir="ltr">
        <strong>{String(current).padStart(2, '0')}</strong>
        <span>/</span>
        {String(total).padStart(2, '0')}
      </div>

      <div className="navigation-actions">
        <button
          className="icon-button"
          onClick={onNext}
          disabled={current >= total}
          aria-label="اسلاید بعدی"
          title="اسلاید بعدی"
          type="button"
        >
          ←
        </button>
        <button
          className="icon-button"
          onClick={onPrevious}
          disabled={current <= 1}
          aria-label="اسلاید قبلی"
          title="اسلاید قبلی"
          type="button"
        >
          →
        </button>
      </div>
    </div>
  );
}
