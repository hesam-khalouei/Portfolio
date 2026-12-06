const itsaazServices = [
  'خدمات سجام',
  'احراز هویت آنلاین',
  'دسترسی غیرحضوری به خدمات',
];

export default function Slide25ITSaaz() {
  return (
    <section className="itsaaz-intro-slide">
      <header className="itsaaz-intro-header">
        <div>
          <div className="eyebrow">IT SAAZ CASE STUDY · DIGITAL SERVICES</div>

          <h1 className="itsaaz-intro-title">
            انتقال خدمات حضوری
            <br />
            <span>به تجربه دیجیتال</span>
          </h1>

          <p className="itsaaz-intro-description">
            طراحی محصولات دیجیتال برای ساده‌تر شدن دسترسی کاربران به خدماتی که
            پیش از آن نیازمند مراجعه حضوری به دفاتر پیشخوان بودند.
          </p>
        </div>

        <div className="itsaaz-intro-index">
          <strong>04</strong>
          <span>PRODUCT CASE STUDY</span>
        </div>
      </header>

      <div className="itsaaz-intro-content">
        <div className="itsaaz-intro-copy">
          <span className="itsaaz-intro-label">PROJECT 01</span>

          <h2>همراه هوشمند</h2>

          <p>
            طراحی اپلیکیشنی برای ارائه آنلاین خدماتی مانند سجام و احراز هویت؛ با
            هدف کاهش نیاز به مراجعه حضوری کاربران به دفاتر پیشخوان.
          </p>

          <div className="itsaaz-service-list">
            {itsaazServices.map((service, index) => (
              <div className="itsaaz-service-item" key={service}>
                <span>0{index + 1}</span>
                <strong>{service}</strong>
              </div>
            ))}
          </div>

          <div className="itsaaz-intro-role">
            <span>MY ROLE</span>
            <strong>Product Designer</strong>
          </div>
        </div>

        <div className="itsaaz-intro-visual">
          <div className="itsaaz-app-image">
            <img
              src="/public/images/itsaaz/hamrahehushmand.png"
              alt="نمای واقعی اپلیکیشن همراه هوشمند"
              loading="lazy"
            />
          </div>

          <div className="itsaaz-app-detail">
            <img
              src="/public/images/itsaaz/1.png"
              alt="صفحه‌ای از اپلیکیشن همراه هوشمند"
              loading="lazy"
            />
          </div>

          <span className="itsaaz-visual-caption">
            HAMRAH SMART · MOBILE APPLICATION
          </span>
        </div>
      </div>

      <footer className="itsaaz-intro-footer">
        <span>IT SAAZ · HAMRAH SMART</span>
        <span>DIGITAL SERVICE EXPERIENCE</span>
      </footer>
    </section>
  );
}
