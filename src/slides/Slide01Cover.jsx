export default function Slide01Cover() {
  return (
    <section className="cover-slide" id="top">
      <div className="cover-copy">
        <div className="eyebrow">PORTFOLIO · 2026</div>

        <h1 className="cover-title">
          امیرحسام
          <br />
          <span>خالویی</span>
        </h1>

        <div className="cover-divider" />

        <h2 className="cover-position">Senior Product Designer</h2>

        <p className="cover-description">
          طراحی تجربه‌های دیجیتال برای حل مسائل پیچیده، خلق محصولات معنادار و
          ایجاد ارزش برای کاربران و کسب‌وکار.
        </p>

        <div className="cover-meta">
          <span>۸+ سال تجربه طراحی</span>
          <span className="meta-separator" />
          <span>FinTech · SaaS · E-commerce</span>
        </div>

        <div className="cover-scroll">
          <span className="scroll-line" />
          <span>برای مشاهده پروژه‌ها ادامه دهید</span>
        </div>
      </div>

      <div className="cover-visual">
        <div className="visual-topline">
          <span>SELECTED WORK</span>
          <span>01 — 26</span>
        </div>

        <div className="cover-image-frame">
          {/* تصویر واقعی محصول را در این مسیر قرار بده */}
          <img
            src="/images/cover/ewano-cover.webp"
            alt="نمایی از رابط کاربری محصول اعتبار اوانو"
            width="1440"
            height="1100"
            fetchPriority="high"
          />

          <div className="image-caption">
            <span>01 / PRODUCT EXPERIENCE</span>
            <strong>Ewano · Credit Platform</strong>
          </div>
        </div>

        <div className="visual-index" aria-hidden="true">
          <span>DESIGN</span>
          <span>THINK</span>
          <span>BUILD</span>
        </div>
      </div>
    </section>
  );
}
