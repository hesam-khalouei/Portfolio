const pishkhanFacts = [
  {
    number: '01',
    title: 'طراحی پنل دفاتر پیشخوان',
    description: 'طراحی تجربه کار با سامانه برای دفاتر ارائه‌دهنده خدمات',
  },
  {
    number: '02',
    title: 'پوشش گسترده',
    description:
      'استفاده از سامانه در حدود ۱۳ هزار دفتر پیشخوان در مقطعی از فعالیت آن',
  },
];

export default function Slide27ITSaazPishkhan() {
  return (
    <section className="itsaaz-pishkhan-slide">
      <header className="itsaaz-pishkhan-header">
        <div>
          <div className="eyebrow">IT SAAZ CASE STUDY · SERVICE NETWORK</div>

          <h1 className="itsaaz-pishkhan-title">
            طراحی برای یک شبکه گسترده
            <br />
            <span>از دفاتر پیشخوان</span>
          </h1>

          <p className="itsaaz-pishkhan-intro">
            طراحی پنلی برای دفاتر پیشخوان؛ بخشی از اکوسیستم خدمات دیجیتال ITSaaz
            که در مقطعی توسط هزاران دفتر مورد استفاده قرار گرفت.
          </p>
        </div>

        <div className="itsaaz-pishkhan-index">
          <strong>03</strong>
          <span>OFFICE PLATFORM</span>
        </div>
      </header>

      <div className="itsaaz-pishkhan-main">
        <div className="itsaaz-pishkhan-visual">
          <div className="itsaaz-pishkhan-dashboard">
            <img
              src="/images/itsaaz/pishkhan/dashboard.webp"
              alt="نمای واقعی پنل دفاتر پیشخوان"
              loading="lazy"
            />
          </div>

          <div className="itsaaz-pishkhan-secondary">
            <img
              src="/images/itsaaz/pishkhan/service-screen.webp"
              alt="نمای یکی از صفحات سامانه دفاتر پیشخوان"
              loading="lazy"
            />
          </div>

          <span className="itsaaz-pishkhan-image-caption">
            PISHKHAN · OFFICE MANAGEMENT PANEL
          </span>
        </div>

        <div className="itsaaz-pishkhan-content">
          <span className="itsaaz-pishkhan-kicker">PRODUCT SCALE</span>

          <div className="itsaaz-pishkhan-metric">
            <strong>۱۳٬۰۰۰</strong>
            <span>دفتر پیشخوان</span>
          </div>

          <p className="itsaaz-pishkhan-metric-note">
            حدود ۱۳ هزار دفتر پیشخوان در مقطعی از فعالیت این سامانه از آن
            استفاده کردند.
          </p>

          <div className="itsaaz-pishkhan-facts">
            {pishkhanFacts.map((fact) => (
              <article className="itsaaz-pishkhan-fact" key={fact.number}>
                <span>{fact.number}</span>
                <div>
                  <h3>{fact.title}</h3>
                  <p>{fact.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="itsaaz-pishkhan-role">
            <span>MY ROLE</span>
            <strong>Product Designer</strong>
          </div>
        </div>
      </div>

      <footer className="itsaaz-pishkhan-footer">
        <span>IT SAAZ · PISHKHAN PLATFORM</span>
        <span>DIGITAL SERVICE ECOSYSTEM</span>
      </footer>
    </section>
  );
}
