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
    <section className="experience-slide">
      <div className="experience-intro">
        <div className="eyebrow">EXPERIENCE · PROFESSIONAL JOURNEY</div>

        <h1 className="experience-title">
          مسیر حرفه‌ای
          <br />
          <span>از طراحی تا رهبری</span>
        </h1>

        <p className="experience-description">
          بیش از هشت سال فعالیت در طراحی محصولات دیجیتال؛ از طراحی رابط و تجربه
          کاربری تا مدیریت تیم طراحی، توسعه سیستم‌های طراحی و مشارکت در
          تصمیم‌های محصول.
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
            در هر مرحله، دامنه مسئولیت‌ها گسترده‌تر شده؛ از طراحی جزئیات تجربه
            تا نگاه کلان به محصول و تیم.
          </p>
        </div>
      </div>

      <div className="experience-timeline">
        <div className="timeline-heading">
          <span>CAREER TIMELINE</span>
          <span>۱۳۹۶ — اکنون</span>
        </div>

        <div className="timeline-list">
          {experiences.map((item, index) => (
            <article
              className={`timeline-item ${item.current ? 'is-current' : ''}`}
              key={item.company}
            >
              <div className="timeline-marker">
                <span />
              </div>

              <div className="timeline-content">
                <div className="timeline-meta">
                  <span className="timeline-period">{item.period}</span>

                  {item.current && (
                    <span className="timeline-current">CURRENT POSITION</span>
                  )}
                </div>

                <div className="timeline-main">
                  <div>
                    <h2>{item.company}</h2>
                    <span className="timeline-role">{item.role}</span>
                  </div>

                  <span className="timeline-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <p className="timeline-description">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="experience-footer">
        <span>PROFESSIONAL JOURNEY</span>
        <span>PRODUCT · EXPERIENCE · LEADERSHIP</span>
      </div>
    </section>
  );
}
