export default function Slide23Vardast() {
  return (
    <section className="slide-23-vardast" dir="rtl">
      <div className="v23-topline">
        <span>VARDast / DESIGN APPROACH</span>
        <span>02 — BEHAVIOR-DRIVEN DESIGN</span>
      </div>

      <div className="v23-heading">
        <span className="v23-eyebrow">رویکرد طراحی</span>
        <h2>
          تصمیم‌گیری بر اساس
          <br />
          <span>رفتار واقعی کاربران</span>
        </h2>
        <p>
          به‌جای تکیه بر حدس، مسیرهای کاربران را بررسی می‌کردم، فرضیه می‌ساختم و
          با آزمایش و بازخورد، تجربه محصول را بهبود می‌دادم.
        </p>
      </div>

      <div className="v23-process">
        <div className="v23-process-line" />

        <article className="v23-step">
          <span className="v23-step-number">01</span>
          <div className="v23-step-icon v23-hotjar-icon">
            <i />
            <i />
            <i />
            <i />
          </div>
          <h3>تحلیل رفتار</h3>
          <p>
            بررسی مسیرهای حرکت کاربران با Hotjar و شناسایی نقاط اصطکاک و ریزش در
            تجربه.
          </p>
          <span className="v23-step-tag">HOTJAR / USER FLOW</span>
        </article>

        <article className="v23-step">
          <span className="v23-step-number">02</span>
          <div className="v23-step-icon v23-ab-icon">
            <b>A</b>
            <span />
            <b>B</b>
          </div>
          <h3>آزمایش و اعتبارسنجی</h3>
          <p>
            اجرای مداوم A/B تست برای مقایسه راهکارها و انتخاب مسیر مؤثرتر بر
            اساس نتیجه.
          </p>
          <span className="v23-step-tag">A/B TESTING</span>
        </article>

        <article className="v23-step">
          <span className="v23-step-number">03</span>
          <div className="v23-step-icon v23-meeting-icon">
            <i />
            <i />
            <i />
          </div>
          <h3>شنیدن صدای فروشنده</h3>
          <p>
            برگزاری جلسات با فروشندگان، شناخت نیازهای واقعی و اولویت‌بندی آن‌ها
            بر اساس اهداف کسب‌وکار.
          </p>
          <span className="v23-step-tag">SELLER FEEDBACK</span>
        </article>

        <article className="v23-step">
          <span className="v23-step-number">04</span>
          <div className="v23-step-icon v23-iteration-icon">
            <i />
            <i />
            <i />
          </div>
          <h3>بهبود تجربه</h3>
          <p>
            ساده‌سازی فلوها، کاهش موانع استفاده و تبدیل بینش‌ها به تغییرات
            کاربردی در پنل‌ها.
          </p>
          <span className="v23-step-tag">CONTINUOUS IMPROVEMENT</span>
        </article>
      </div>

      <div className="v23-bottom">
        <strong>رفتار کاربر، ورودی تصمیم طراحی بود.</strong>
        <span>از مشاهده تا آزمایش و بهبود</span>
      </div>
    </section>
  );
}
