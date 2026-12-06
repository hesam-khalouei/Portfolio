const ewanoScopes = [
  'محصولات اعتباری',
  'فعال‌سازی اعتبار',
  'مدیریت اعتبار',
  'پرداخت و قبوض',
  'بازپرداخت',
  'لندینگ کمپین‌ها',
];

export default function Slide05Ewano() {
  return (
    <section className="ewano-slide" aria-labelledby="ewano-title">
      <div className="ewano-topline">
        <span>SELECTED WORK / 01</span>
        <span>FINTECH · DIGITAL CREDIT</span>
      </div>

      <div className="ewano-main">
        <header className="ewano-heading">
          <div className="ewano-heading-main">
            <div className="ewano-eyebrow">
              <span />
              CASE STUDY · EBCOM
            </div>

            <h1 className="ewano-title" id="ewano-title">
              اوانو
              <span className="ewano-english">EWANO</span>
            </h1>

            <p className="ewano-lead">
              طراحی و بهبود تجربه محصولات اعتباری و خدمات مالی دیجیتال؛ از
              فعال‌سازی اعتبار تا مدیریت، پرداخت و بازپرداخت.
            </p>
          </div>

          <div className="ewano-project-meta">
            <div className="ewano-meta-item">
              <span>نقش من</span>
              <strong>Senior Product Designer</strong>
            </div>

            <div className="ewano-meta-item">
              <span>حوزه</span>
              <strong>FinTech · Credit Platform</strong>
            </div>

            <div className="ewano-meta-item">
              <span>بازه همکاری</span>
              <strong>اردیبهشت ۱۴۰۴ — تاکنون</strong>
            </div>
          </div>
        </header>

        <div className="ewano-showcase">
          <div className="ewano-showcase-copy">
            <span className="ewano-showcase-kicker">PRODUCT EXPERIENCE</span>

            <h2>
              تجربه اعتبار،
              <br />
              در تمام مسیر استفاده
            </h2>

            <p>
              مشارکت در طراحی نقاط مختلف چرخه اعتبار؛ با تمرکز بر ساده‌تر کردن
              تعامل کاربران با خدمات مالی.
            </p>

            <div className="ewano-showcase-bottom">
              <span className="ewano-showcase-line" />
              <span>EWANO / PRODUCT DESIGN</span>
            </div>
          </div>

          <div className="ewano-showcase-visual">
            <div className="ewano-phone ewano-phone--back">
              <img
                src="/images/ewano/credit-management.png"
                alt="اسکرین‌شات واقعی صفحه مدیریت اعتبار در اپلیکیشن اوانو"
              />
            </div>

            <div className="ewano-phone ewano-phone--front">
              <img
                src="/images/ewano/activated.png"
                alt="اسکرین‌شات واقعی صفحه اپلیکیشن اوانو"
              />
            </div>

            <span className="ewano-visual-caption">REAL PRODUCT SCREENS</span>
          </div>

          <span className="ewano-showcase-index">01</span>
        </div>

        <footer className="ewano-bottom">
          <div className="ewano-bottom-intro">
            <span>PROJECT SCOPE</span>
            <p>حوزه‌های مشارکت در طراحی و بهبود تجربه محصول</p>
          </div>

          <div className="ewano-scope-list">
            {ewanoScopes.map((scope) => (
              <span key={scope}>{scope}</span>
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
}
