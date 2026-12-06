const campaignHighlights = [
  {
    number: '01',
    title: 'انتقال پیام کمپین',
    description: 'ارائه پیشنهاد اصلی و اطلاعات ضروری به شکلی واضح و قابل درک.',
  },
  {
    number: '02',
    title: 'معرفی پیشنهاد',
    description: 'نمایش شرایط و مزایای کمپین در ساختاری منظم و قابل اسکن.',
  },
  {
    number: '03',
    title: 'هدایت به اقدام',
    description: 'طراحی مسیر دسترسی کاربر به اقدام اصلی کمپین.',
  },
];

export default function Slide12EwanoCampaign() {
  return (
    <section className="ewano-campaign-slide">
      <header className="ewano-campaign-header">
        <div>
          <div className="eyebrow">
            EWANO CASE STUDY · CAMPAIGN LANDING PAGES
          </div>

          <h1 className="ewano-campaign-title">
            هر کمپین،
            <br />
            <span>یک تجربه مستقل برای ارتباط با کاربر</span>
          </h1>

          <p className="ewano-campaign-intro">
            طراحی لندینگ‌پیج‌های کمپین با تمرکز بر پیام، پیشنهاد و مسیر اقدام.
          </p>
        </div>

        <div className="ewano-campaign-index">
          <strong>04</strong>
          <span>CAMPAIGN DESIGN</span>
        </div>
      </header>

      <div className="ewano-campaign-main">
        <div className="ewano-campaign-showcase">
          <div className="ewano-campaign-showcase-top">
            <span>CAMPAIGN LANDING PAGE</span>
            <span>DESKTOP VIEW</span>
          </div>

          <div className="ewano-campaign-main-image">
            <img
              src="/images/ewano/campaign/campaign-desktop.webp"
              alt="نمای کامل لندینگ‌پیج کمپین اوانو در دسکتاپ"
              loading="lazy"
            />
          </div>

          <div className="ewano-campaign-secondary-images">
            <div className="ewano-campaign-secondary-image">
              <img
                src="/images/ewano/campaign/campaign-mobile.webp"
                alt="نمای موبایل لندینگ‌پیج کمپین اوانو"
                loading="lazy"
              />
              <span>MOBILE VIEW</span>
            </div>

            <div className="ewano-campaign-secondary-image">
              <img
                src="/images/ewano/campaign/campaign-detail.webp"
                alt="جزئیات طراحی و بخش‌های لندینگ‌پیج کمپین اوانو"
                loading="lazy"
              />
              <span>PAGE DETAIL</span>
            </div>
          </div>
        </div>

        <aside className="ewano-campaign-content">
          <div className="ewano-campaign-content-heading">
            <span>DESIGN FOCUS</span>
            <h2>از پیام کمپین تا اقدام کاربر</h2>
          </div>

          <div className="ewano-campaign-highlights">
            {campaignHighlights.map((item) => (
              <article className="ewano-campaign-highlight" key={item.number}>
                <span>{item.number}</span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ewano-campaign-metric">
            <span>CAMPAIGN SCALE</span>
            <strong>۱۰ همت</strong>
            <p>اعتبار تخصیص‌یافته در کمپین مورد اشاره</p>
          </div>
        </aside>
      </div>

      <div className="ewano-campaign-note">
        عدد ۱۰ همت مربوط به کمپین مورد اشاره است و با آمار اعتبار ۶ قسطه در
        اسلاید نتایج ترکیب نشده است.
      </div>

      <footer className="ewano-campaign-footer">
        <span>EWANO · CAMPAIGN EXPERIENCE</span>
        <span>DESIGNING FOR ENGAGEMENT AND ACTION</span>
      </footer>
    </section>
  );
}
