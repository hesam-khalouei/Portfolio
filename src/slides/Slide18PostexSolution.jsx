const services = [
  {
    number: '01',
    name: 'Ship by Seller',
    title: 'ارسال مستقیم توسط فروشنده',
    description:
      'پیشنهاد و راه‌اندازی سرویسی برای فروشندگان دیجی‌کالا با امکان مدیریت فرایند ارسال مرسوله‌ها.',
    image: '/images/postex/growth/ship-by-seller.webp',
    alt: 'نمای واقعی سرویس Ship by Seller',
  },
  {
    number: '02',
    name: 'Bulk',
    title: 'ثبت گروهی مرسوله‌ها',
    description:
      'طراحی سرویس ثبت هم‌زمان تعداد زیادی مرسوله برای ساده‌تر شدن فرایند ارسال فروشندگان.',
    image: '/images/postex/growth/bulk.webp',
    alt: 'نمای واقعی سرویس ثبت گروهی مرسوله‌ها',
  },
];

export default function Slide18PostexGrowth() {
  return (
    <section className="postex-growth-slide">
      <header className="postex-growth-header">
        <div>
          <div className="eyebrow">POSTEX CASE STUDY · BUSINESS GROWTH</div>

          <h1 className="postex-growth-title">
            از یک نیاز عملیاتی،
            <br />
            <span>تا دو سرویس کلیدی</span>
          </h1>

          <p className="postex-growth-intro">
            مشارکت در پیشنهاد، طراحی و راه‌اندازی دو سرویس برای توسعه ظرفیت
            ارسال فروشندگان.
          </p>
        </div>

        <div className="postex-growth-index">
          <strong>02</strong>
          <span>SERVICE LAUNCH</span>
        </div>
      </header>

      <div className="postex-growth-services">
        {services.map((service) => (
          <article className="postex-growth-service" key={service.number}>
            <div className="postex-growth-service-top">
              <span>{service.number}</span>
              <span>{service.name}</span>
            </div>

            <div className="postex-growth-service-image">
              <img src={service.image} alt={service.alt} loading="lazy" />
            </div>

            <div className="postex-growth-service-copy">
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
          </article>
        ))}
      </div>

      <section className="postex-growth-result">
        <div className="postex-growth-result-copy">
          <span>COMBINED BUSINESS IMPACT</span>
          <h2>نتیجه راه‌اندازی هر دو سرویس</h2>
          <p>
            رشد تعداد سفارش‌ها پس از راه‌اندازی Ship by Seller و Bulk، در بازه
            شش‌ماهه.
          </p>
        </div>

        <div className="postex-growth-metric">
          <strong>۳۰٪</strong>
          <span>رشد سفارش‌ها</span>
          <small>در بازه ۶ ماهه</small>
        </div>
      </section>

      <footer className="postex-growth-footer">
        <span>POSTEX · SHIP BY SELLER + BULK</span>
        <span>PRODUCT INITIATIVE · BUSINESS IMPACT</span>
      </footer>
    </section>
  );
}
