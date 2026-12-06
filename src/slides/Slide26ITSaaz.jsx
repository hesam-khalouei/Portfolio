const hubCapabilities = [
  {
    number: '01',
    title: 'دسترسی به APIها',
    description: 'ارائه بستری برای مشاهده و انتخاب سرویس‌های API',
  },
  {
    number: '02',
    title: 'خرید سرویس',
    description: 'امکان تهیه APIهای موردنیاز شرکت‌ها و سازمان‌ها',
  },
  {
    number: '03',
    title: 'مدیریت سرویس‌ها',
    description: 'مدیریت سرویس‌های تهیه‌شده از طریق پنل',
  },
];

export default function Slide26ITSaazHub() {
  return (
    <section className="itsaaz-hub-slide">
      <header className="itsaaz-hub-header">
        <div>
          <div className="eyebrow">IT SAAZ CASE STUDY · B2B PLATFORM</div>

          <h1 className="itsaaz-hub-title">
            طراحی تجربه خرید و مدیریت
            <br />
            <span>سرویس‌های API</span>
          </h1>

          <p className="itsaaz-hub-intro">
            طراحی IT Hub؛ پنلی برای ارائه، خرید و مدیریت APIها توسط شرکت‌ها و
            سازمان‌ها.
          </p>
        </div>

        <div className="itsaaz-hub-index">
          <strong>02</strong>
          <span>B2B PRODUCT</span>
        </div>
      </header>

      <section className="itsaaz-hub-main">
        <div className="itsaaz-hub-visual">
          <div className="itsaaz-hub-screen">
            <img
              src="/images/itsaaz/it-hub/dashboard.webp"
              alt="نمای واقعی داشبورد IT Hub"
              loading="lazy"
            />
          </div>

          <div className="itsaaz-hub-detail">
            <img
              src="/images/itsaaz/it-hub/api-list.webp"
              alt="نمای واقعی فهرست APIها در IT Hub"
              loading="lazy"
            />
          </div>

          <span className="itsaaz-hub-visual-label">
            IT HUB · API MANAGEMENT PANEL
          </span>
        </div>

        <div className="itsaaz-hub-copy">
          <span className="itsaaz-hub-kicker">PRODUCT OVERVIEW</span>

          <h2>یک پنل برای تعامل سازمان‌ها با خدمات API</h2>

          <p>
            IT Hub با هدف فراهم‌کردن بستری برای دسترسی سازمان‌ها به سرویس‌های
            API طراحی شد؛ از مشاهده سرویس‌ها تا خرید و مدیریت آن‌ها.
          </p>

          <div className="itsaaz-hub-capabilities">
            {hubCapabilities.map((item) => (
              <article className="itsaaz-hub-capability" key={item.number}>
                <span>{item.number}</span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="itsaaz-hub-role">
            <span>MY ROLE</span>
            <strong>Product Designer</strong>
          </div>
        </div>
      </section>

      <footer className="itsaaz-hub-footer">
        <span>IT SAAZ · IT HUB</span>
        <span>B2B · API SALES & MANAGEMENT</span>
      </footer>
    </section>
  );
}
