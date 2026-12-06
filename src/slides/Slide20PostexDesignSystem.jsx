const systemLayers = [
  {
    number: '01',
    title: 'Foundations',
    description: 'رنگ، تایپوگرافی، فاصله‌ها و اصول پایه طراحی',
  },
  {
    number: '02',
    title: 'Components',
    description: 'اجزای رابط کاربری و حالت‌های مختلف آن‌ها',
  },
  {
    number: '03',
    title: 'Patterns',
    description: 'الگوهای تکرارشونده در طراحی تجربه محصولات',
  },
];

export default function Slide20PostexDesignSystem() {
  return (
    <section className="postex-ds-slide">
      <header className="postex-ds-header">
        <div>
          <div className="eyebrow">POSTEX CASE STUDY · DESIGN SYSTEM</div>

          <h1 className="postex-ds-title">
            ساخت یک زبان مشترک
            <br />
            <span>برای طراحی محصول</span>
          </h1>

          <p className="postex-ds-intro">
            طراحی و مدیریت Design System با هدف ایجاد انسجام در تجربه‌های محصول
            و ساده‌تر شدن همکاری تیم طراحی و توسعه.
          </p>
        </div>

        <div className="postex-ds-index">
          <strong>04</strong>
          <span>DESIGN SYSTEM</span>
        </div>
      </header>

      <div className="postex-ds-visual">
        <div className="postex-ds-main-image">
          <img
            src="/images/postex/design-system/system-overview.webp"
            alt="نمای واقعی فایل Design System پستکس"
            loading="lazy"
          />
          <span>DESIGN SYSTEM OVERVIEW</span>
        </div>

        <div className="postex-ds-side">
          <div className="postex-ds-side-image">
            <img
              src="/images/postex/design-system/components.webp"
              alt="نمونه کامپوننت‌های Design System پستکس"
              loading="lazy"
            />
          </div>

          <div className="postex-ds-side-image">
            <img
              src="/images/postex/design-system/foundations.webp"
              alt="نمونه اصول پایه طراحی در Design System پستکس"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="postex-ds-layers">
        <div className="postex-ds-layers-heading">
          <span>DESIGN SYSTEM STRUCTURE</span>
          <p>ساختار سیستم طراحی</p>
        </div>

        <div className="postex-ds-layer-list">
          {systemLayers.map((layer) => (
            <article className="postex-ds-layer" key={layer.number}>
              <span className="postex-ds-layer-number">{layer.number}</span>

              <div>
                <h2>{layer.title}</h2>
                <p>{layer.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <footer className="postex-ds-footer">
        <span>POSTEX · DESIGN SYSTEM</span>
        <span>DESIGN LEADERSHIP · PRODUCT DESIGN</span>
      </footer>
    </section>
  );
}
