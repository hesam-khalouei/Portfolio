const achievements = [
  {
    number: '01',
    title: 'بازگشت Shipito',
    description:
      'بازطراحی سرویسی که از چرخه استفاده خارج شده بود و بازگرداندن آن به چرخه استفاده.',
    image: '/images/postex/impact/shipito-impact.webp',
    alt: 'تصویر واقعی سرویس Shipito',
    type: 'PRODUCT REDESIGN',
  },
  {
    number: '02',
    title: 'راه‌اندازی دو سرویس',
    description:
      'پیشنهاد و مشارکت در راه‌اندازی Ship by Seller و Bulk برای توسعه خدمات فروشندگان.',
    image: '/images/postex/impact/services-impact.webp',
    alt: 'تصویر واقعی سرویس‌های Ship by Seller و Bulk',
    type: 'NEW SERVICES',
  },
];

export default function Slide21PostexImpact() {
  return (
    <section className="postex-impact-slide">
      <header className="postex-impact-header">
        <div>
          <div className="eyebrow">POSTEX CASE STUDY · OUTCOME</div>

          <h1 className="postex-impact-title">
            طراحی فراتر از رابط کاربری؛
            <br />
            <span>اثر در کسب‌وکار</span>
          </h1>

          <p className="postex-impact-intro">
            بخشی از تأثیر فعالیت‌های طراحی و توسعه محصول در دوره همکاری با
            پستکس.
          </p>
        </div>

        <div className="postex-impact-index">
          <strong>05</strong>
          <span>PROJECT IMPACT</span>
        </div>
      </header>

      <div className="postex-impact-achievements">
        {achievements.map((item) => (
          <article className="postex-impact-card" key={item.number}>
            <div className="postex-impact-card-top">
              <span>{item.number}</span>
              <span>{item.type}</span>
            </div>

            <div className="postex-impact-image">
              <img src={item.image} alt={item.alt} loading="lazy" />
            </div>

            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <section className="postex-impact-growth">
        <div className="postex-impact-growth-copy">
          <span>COMBINED RESULT · SHIP BY SELLER + BULK</span>
          <h2>رشد سفارش‌های پستکس</h2>
          <p>
            حاصل راه‌اندازی و توسعه مشترک دو سرویس Ship by Seller و Bulk در بازه
            شش‌ماهه.
          </p>
        </div>

        <div className="postex-impact-growth-number">
          <strong>۳۰٪</strong>
          <span>افزایش تعداد سفارش‌ها</span>
          <small>در بازه ۶ ماهه</small>
        </div>
      </section>

      <div className="postex-impact-contribution">
        <div>
          <span>MY CONTRIBUTION</span>
          <strong>Team Lead Design</strong>
        </div>

        <p>
          از پیشنهاد سرویس و طراحی تجربه تا هدایت فعالیت‌های طراحی و توسعه سیستم
          طراحی.
        </p>
      </div>

      <footer className="postex-impact-footer">
        <span>POSTEX · PROJECT OUTCOME</span>
        <span>PRODUCT DESIGN · BUSINESS IMPACT</span>
      </footer>
    </section>
  );
}
