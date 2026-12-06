const vardastPanels = [
  {
    number: '01',
    title: 'پنل مدیریت',
    description: 'مدیریت و نظارت بر بخش‌های مختلف پلتفرم',
    image: '/public/images/vardast/admin.png',
    alt: 'تصویر واقعی پنل مدیریت وردست',
  },
  {
    number: '02',
    title: 'پنل فروشندگان',
    description: 'ابزارهای موردنیاز فروشندگان برای مدیریت فعالیت‌ها',
    image: '/public/images/vardast/seller.png',
    alt: 'تصویر واقعی پنل فروشندگان وردست',
  },
  {
    number: '03',
    title: 'پنل مشتریان',
    description: 'تجربه کاربران برای استفاده از خدمات پلتفرم',
    image: '/public/images/vardast/vardast.png',
    alt: 'تصویر واقعی پنل مشتریان وردست',
  },
];

export default function Slide22Vardast() {
  return (
    <section className="vardast-intro-slide">
      <header className="vardast-intro-header">
        <div>
          <div className="eyebrow">PRODUCT CASE STUDY · Vardast</div>

          <h1 className="vardast-intro-title">
            ساخت محصول
            <br />
            <span>از نقطه صفر</span>
          </h1>

          <p className="vardast-intro-description">
            طراحی و مدیریت تجربه یک پلتفرم چندبخشی؛ از شکل‌گیری اولیه محصول تا
            توسعه پنل‌های مختلف برای مشتریان، فروشندگان و تیم مدیریت.
          </p>
        </div>

        <div className="vardast-intro-index">
          <strong>03</strong>
          <span>PRODUCT CASE STUDY</span>
        </div>
      </header>

      <section className="vardast-intro-meta">
        <div>
          <span>MY ROLE</span>
          <strong>Design Manager</strong>
        </div>

        <div>
          <span>PROJECT SCOPE</span>
          <strong>0 → 1 Product Design</strong>
        </div>

        <div>
          <span>CORE PLATFORMS</span>
          <strong>3 Connected Panels</strong>
        </div>
      </section>

      <section className="vardast-panels">
        <div className="vardast-panels-heading">
          <div>
            <span>PRODUCT ECOSYSTEM</span>
            <h2>سه پنل، یک اکوسیستم</h2>
          </div>

          <p>طراحی تجربه متناسب با نیاز هر گروه از کاربران</p>
        </div>

        <div className="vardast-panel-grid">
          {vardastPanels.map((panel) => (
            <article className="vardast-panel-card" key={panel.number}>
              <div className="vardast-panel-image">
                <img src={panel.image} alt={panel.alt} loading="lazy" />
              </div>

              <div className="vardast-panel-info">
                <span>{panel.number}</span>

                <div>
                  <h3>{panel.title}</h3>
                  <p>{panel.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="vardast-intro-footer">
        <span>VARDAST · PRODUCT DESIGN FROM ZERO</span>
        <span>DESIGN MANAGEMENT</span>
      </footer>
    </section>
  );
}
