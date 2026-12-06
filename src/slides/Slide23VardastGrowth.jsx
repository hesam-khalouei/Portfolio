const processSteps = [
  {
    number: '01',
    title: 'مشاهده رفتار کاربران',
    description:
      'استفاده از Hotjar برای بررسی مسیر حرکت کاربران و شناسایی نقاط اصطکاک در تجربه محصول.',
  },
  {
    number: '02',
    title: 'آزمون و مقایسه',
    description:
      'اجرای تست‌های A/B برای ارزیابی راه‌حل‌های طراحی و مقایسه رفتار کاربران.',
  },
  {
    number: '03',
    title: 'گفت‌وگو با فروشندگان',
    description:
      'برگزاری جلسات با فروشندگان برای شناخت نیازهای واقعی و مشکلات فرایندهای کاری آن‌ها.',
  },
  {
    number: '04',
    title: 'بهبود تجربه محصول',
    description:
      'تبدیل یافته‌ها به تغییرات کاربردی، ساده‌سازی مسیرها و اضافه‌کردن قابلیت‌های هم‌راستا با نیاز کسب‌وکار.',
  },
];

export default function Slide23VardastProcess() {
  return (
    <section className="vardast-process-slide">
      <header className="vardast-process-header">
        <div>
          <div className="eyebrow">VARDAST CASE STUDY · DESIGN PROCESS</div>

          <h1 className="vardast-process-title">
            تصمیم‌گیری بر اساس
            <br />
            <span>رفتار واقعی کاربران</span>
          </h1>

          <p className="vardast-process-intro">
            برای بهبود محصول، رفتار کاربران را بررسی می‌کردم، راه‌حل‌ها را
            می‌آزمودم و نیازهای فروشندگان را مستقیماً وارد فرایند طراحی می‌کردم.
          </p>
        </div>

        <div className="vardast-process-index">
          <strong>02</strong>
          <span>DESIGN PROCESS</span>
        </div>
      </header>

      <div className="vardast-process-evidence">
        <figure className="vardast-process-hotjar">
          <img
            src="/public/images/vardast/behavior.png"
            alt="نمونه واقعی تحلیل رفتار کاربران در Hotjar"
            loading="lazy"
          />
          <figcaption>
            <span>01 / BEHAVIOR ANALYSIS</span>
            <strong>تحلیل رفتار کاربران</strong>
          </figcaption>
        </figure>

        <figure className="vardast-process-ab">
          <img
            src="/public/images/vardast/competitive.png"
            alt="نمونه واقعی تست A/B در پروژه وردست"
            loading="lazy"
          />
          <figcaption>
            <span>02 / ANALYZING</span>
            <strong>بررسی رقبا</strong>
          </figcaption>
        </figure>
      </div>

      <section className="vardast-process-method">
        <div className="vardast-process-method-heading">
          <span>HOW I WORKED</span>
          <h2>از مشاهده تا بهبود</h2>
        </div>

        <div className="vardast-process-steps">
          {processSteps.map((step) => (
            <article className="vardast-process-step" key={step.number}>
              <span className="vardast-process-step-number">{step.number}</span>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="vardast-process-footer">
        <span>VARDAST · USER-CENTERED DESIGN</span>
        <span>HOTJAR · A/B TESTING · SELLER SESSIONS</span>
      </footer>
    </section>
  );
}
