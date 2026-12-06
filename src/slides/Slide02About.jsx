export default function Slide02About() {
  return (
    <section className="about-slide" aria-labelledby="about-title">
      <div className="about-copy">
        <div className="about-eyebrow">
          <span className="about-eyebrow-dot" />
          ABOUT ME
          <span className="about-eyebrow-divider" />
          <span className="about-eyebrow-fa">درباره من</span>
        </div>

        <h1 className="about-title" id="about-title">
          طراحی محصول،
          <br />
          <span>فراتر از رابط کاربری.</span>
        </h1>

        <p className="about-lead">
          من امیرحسام خالویی هستم؛ طراح محصول با بیش از ۸ سال تجربه در طراحی
          محصولات دیجیتال.
        </p>

        <p className="about-description">
          در پروژه‌های مختلف، از فین‌تک و تجارت الکترونیک تا لجستیک و خدمات
          دیجیتال، روی تبدیل مسئله‌های پیچیده به تجربه‌هایی روشن و قابل استفاده
          کار کرده‌ام. رویکردم ترکیبی از نگاه کاربر، اهداف کسب‌وکار و واقعیت‌های
          فنی است.
        </p>

        <div className="about-focus">
          <span className="about-focus-label">AREAS OF FOCUS</span>
          <div className="about-focus-list">
            <span>Product Thinking</span>
            <span>UX Strategy</span>
            <span>Interaction Design</span>
            <span>Design Systems</span>
            <span>Design Leadership</span>
          </div>
        </div>
      </div>

      <aside className="about-visual" aria-label="نمایی از رویکرد طراحی محصول">
        <div className="about-visual-head">
          <span>MY DESIGN APPROACH</span>
          <span>01 / 03</span>
        </div>

        <div className="about-visual-core">
          <div className="about-orbit about-orbit-outer" />
          <div className="about-orbit about-orbit-middle" />
          <div className="about-orbit about-orbit-inner" />

          <div className="about-core-mark">
            <span>PRODUCT</span>
            <strong>DESIGN</strong>
          </div>

          <span className="about-orbit-label orbit-label-top">PEOPLE</span>
          <span className="about-orbit-label orbit-label-right">BUSINESS</span>
          <span className="about-orbit-label orbit-label-bottom">TECHNOLOGY</span>
        </div>

        <div className="about-visual-footer">
          <div className="about-years">
            <strong>8+</strong>
            <span>YEARS OF EXPERIENCE</span>
          </div>
          <div className="about-visual-note">
            <span>FROM COMPLEXITY</span>
            <strong>TO CLARITY.</strong>
          </div>
        </div>
      </aside>

      <div className="about-domains" aria-label="حوزه‌های تجربه">
        <span className="about-domains-label">INDUSTRIES</span>
        <span>FINTECH</span>
        <i />
        <span>LOGISTICS</span>
        <i />
        <span>E-COMMERCE</span>
        <i />
        <span>DIGITAL SERVICES</span>
      </div>
    </section>
  );
}
