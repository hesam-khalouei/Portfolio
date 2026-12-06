const services = [
  {
    number: '01',
    title: 'مدیریت اعتبار',
    description: 'تجربه مشاهده و مدیریت اطلاعات اعتبار کاربران.',
    image: '/images/ewano/services/credit-management.webp',
    imageAlt: 'نمای واقعی سرویس مدیریت اعتبار اوانو',
  },
  {
    number: '02',
    title: 'پرداخت و قبوض',
    description: 'طراحی تجربه دسترسی به خدمات پرداخت و مدیریت قبوض.',
    image: '/images/ewano/services/bills-payment.webp',
    imageAlt: 'نمای واقعی سرویس پرداخت و قبوض اوانو',
  },
  {
    number: '03',
    title: 'فعال‌سازی اعتبار',
    description: 'بهبود مسیر دسترسی کاربران به محصولات اعتباری.',
    image: '/images/ewano/services/credit-activation.webp',
    imageAlt: 'نمای واقعی فرایند فعال‌سازی اعتبار اوانو',
  },
];

export default function Slide15EwanoServices() {
  return (
    <section className="ewano-services-slide">
      <header className="ewano-services-header">
        <div>
          <div className="eyebrow">EWANO CASE STUDY · PRODUCT ECOSYSTEM</div>

          <h1 className="ewano-services-title">
            طراحی در مقیاس یک اکوسیستم،
            <br />
            <span>نه فقط یک صفحه یا محصول</span>
          </h1>

          <p className="ewano-services-intro">
            بخشی از حوزه‌هایی که در طراحی تجربه محصولات و سرویس‌های اوانو روی
            آن‌ها کار کردم.
          </p>
        </div>

        <div className="ewano-services-index">
          <strong>07</strong>
          <span>PRODUCT ECOSYSTEM</span>
        </div>
      </header>

      <div className="ewano-services-grid">
        {services.map((service) => (
          <article className="ewano-service-card" key={service.number}>
            <div className="ewano-service-card-top">
              <span>{service.number}</span>
              <span>EWANO SERVICE</span>
            </div>

            <div className="ewano-service-image">
              <img src={service.image} alt={service.imageAlt} loading="lazy" />
            </div>

            <div className="ewano-service-card-content">
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="ewano-services-bottom">
        <div>
          <span>MY ROLE</span>
          <strong>Senior Product Designer</strong>
        </div>

        <p>مشارکت در طراحی و بهبود تجربه سرویس‌های مختلف در پلتفرم اوانو.</p>
      </div>

      <footer className="ewano-services-footer">
        <span>EWANO · PRODUCT DESIGN</span>
        <span>ONE ECOSYSTEM · MULTIPLE EXPERIENCES</span>
      </footer>
    </section>
  );
}
