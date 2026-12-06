const systemLayers = [
  {
    number: '01',
    title: 'Foundations',
    description: 'رنگ، تایپوگرافی، فاصله‌گذاری و قواعد پایه طراحی',
  },
  {
    number: '02',
    title: 'Components',
    description: 'اجزای رابط کاربری و الگوهای قابل استفاده مجدد',
  },
  {
    number: '03',
    title: 'Patterns',
    description: 'الگوهای تعاملی و ساختارهای مشترک بین صفحات',
  },
  {
    number: '04',
    title: 'Documentation',
    description: 'مستندسازی و نگهداری قواعد استفاده از سیستم',
  },
];

export default function Slide14EwanoDesignSystem() {
  return (
    <section className="ewano-system-slide">
      <header className="ewano-system-header">
        <div>
          <div className="eyebrow">EWANO CASE STUDY · DESIGN SYSTEM</div>

          <h1 className="ewano-system-title">
            از طراحی کامپوننت،
            <br />
            <span>تا ساخت یک زبان مشترک</span>
          </h1>

          <p className="ewano-system-intro">
            مدیریت و توسعه Design System برای ایجاد انسجام در تجربه و رابط
            کاربری محصولات اوانو.
          </p>
        </div>

        <div className="ewano-system-index">
          <strong>06</strong>
          <span>DESIGN SYSTEM</span>
        </div>
      </header>

      <div className="ewano-system-main">
        <div className="ewano-system-visual">
          <div className="ewano-system-visual-top">
            <span>DESIGN SYSTEM OVERVIEW</span>
            <span>FIGMA LIBRARY</span>
          </div>

          <div className="ewano-system-image">
            <img
              src="/images/ewano/design-system/system-overview.webp"
              alt="نمای واقعی فایل Design System اوانو در فیگما"
              loading="lazy"
            />
          </div>

          <div className="ewano-system-visual-caption">
            نمایی از ساختار و اجزای سیستم طراحی
          </div>
        </div>

        <div className="ewano-system-details">
          <div className="ewano-system-section-heading">
            <span>SYSTEM STRUCTURE</span>
            <h2>ساختار یکپارچه برای طراحی</h2>
          </div>

          <div className="ewano-system-layers">
            {systemLayers.map((layer) => (
              <article className="ewano-system-layer" key={layer.number}>
                <span>{layer.number}</span>

                <div>
                  <h3>{layer.title}</h3>
                  <p>{layer.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ewano-system-role">
            <span>MY RESPONSIBILITY</span>
            <strong>مدیریت و توسعه سیستم طراحی</strong>
            <p>حفظ انسجام اجزا، توسعه کتابخانه و نگهداری استانداردهای طراحی.</p>
          </div>
        </div>
      </div>

      <footer className="ewano-system-footer">
        <span>EWANO · DESIGN SYSTEM</span>
        <span>CONSISTENCY · REUSABILITY · SCALABILITY</span>
      </footer>
    </section>
  );
}
