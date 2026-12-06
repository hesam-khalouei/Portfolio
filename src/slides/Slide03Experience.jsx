const experiences = [
  {
    period: 'اردیبهشت ۱۴۰۴ — تاکنون',
    company: 'EBCOM',
    role: 'Senior Product Designer',
    description: 'طراحی تجربه محصولات اعتباری و خدمات دیجیتال اوانو',
    current: true,
  },
  {
    period: 'مهر ۱۴۰۳ — فروردین ۱۴۰۴',
    company: 'Postex',
    role: 'Team Lead Design',
    description: 'طراحی تجربه محصولات لجستیک و بهبود فرایندهای عملیاتی',
  },
  {
    period: 'فروردین ۱۴۰۲ — شهریور ۱۴۰۳',
    company: 'Vardast',
    role: 'Design Manager',
    description: 'هدایت طراحی محصول و توسعه تجربه فروشندگان',
  },
  {
    period: 'آبان ۱۴۰۰ — اسفند ۱۴۰۱',
    company: 'ITSaaz',
    role: 'Product Designer',
    description: 'طراحی و توسعه تجربه محصولات دیجیتال',
  },
  {
    period: 'مهر ۱۳۹۸ — مهر ۱۴۰۰',
    company: 'Standard',
    role: 'UI/UX Designer',
    description: 'طراحی رابط و تجربه کاربری محصولات دیجیتال',
  },
  {
    period: 'تیر ۱۳۹۶ — شهریور ۱۳۹۸',
    company: 'Freelance',
    role: 'UI/UX Designer',
    description: 'همکاری با کسب‌وکارهای مختلف در طراحی محصولات دیجیتال',
  },
];

export default function Slide03Experience() {
  return (
    <section className="experience-slide" aria-labelledby="experience-title">
      <header className="experience-intro">
        <div className="experience-eyebrow">
          <span className="experience-eyebrow-dot" />
          PROFESSIONAL JOURNEY
          <span className="experience-eyebrow-divider" />
          <span>سوابق کاری</span>
        </div>

        <h1 className="experience-title" id="experience-title">
          مسیر حرفه‌ای
          <br />
          <span>از طراحی تا رهبری</span>
        </h1>

        <p className="experience-description">
          بیش از هشت سال فعالیت در طراحی محصولات دیجیتال؛ از طراحی رابط و تجربه
          کاربری تا هدایت تیم طراحی و مشارکت در تصمیم‌های محصول.
        </p>

        <div className="experience-summary">
          <strong>۸+</strong>
          <div>
            <span>سال تجربه حرفه‌ای</span>
            <small>از ۱۳۹۶ تا امروز</small>
          </div>
        </div>

        <div className="experience-note">
          <span className="experience-note-line" />
          <p>
            در طول این مسیر، مسئولیت‌ها از طراحی جزئیات تجربه به نگاه جامع‌تر
            نسبت به محصول و تیم گسترش پیدا کرده‌اند.
          </p>
        </div>
      </header>

      <div className="experience-timeline">
        <div className="timeline-heading">
          <div>
            <span className="timeline-heading-kicker">CAREER TIMELINE</span>
            <h2>تجربه‌های کاری</h2>
          </div>
          <span className="timeline-range">۱۳۹۶ — اکنون</span>
        </div>

        <div className="timeline-list">
          {experiences.map((item, index) => (
            <article
              className={`timeline-item ${item.current ? 'is-current' : ''}`}
              key={`${item.company}-${item.period}`}
            >
              <div className="timeline-marker" aria-hidden="true">
                <span />
              </div>

              <div className="timeline-content">
                <div className="timeline-meta">
                  <span className="timeline-period">{item.period}</span>
                  {item.current && (
                    <span className="timeline-current">CURRENT</span>
                  )}
                </div>

                <div className="timeline-main">
                  <div className="timeline-company-block">
                    <h3>{item.company}</h3>
                    <span className="timeline-role">{item.role}</span>
                  </div>
                  <span className="timeline-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <p className="timeline-description">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="experience-footer">
          <span>PRODUCT DESIGN</span>
          <span>UX · INTERACTION · LEADERSHIP</span>
        </div>
      </div>
    </section>
  );
}
