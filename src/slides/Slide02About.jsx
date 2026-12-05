export default function Slide02About() {
  return (
    <section className="about-slide">
      <div className="about-main">
        <div className="eyebrow">ABOUT ME · WHO I AM</div>

        <h1 className="about-title">
          من طراحی می‌کنم
          <br />
          تا مسائل پیچیده
          <br />
          <span>ساده‌تر حل شوند.</span>
        </h1>

        <p className="about-description">
          من امیرحسام خالویی هستم؛ طراح محصولی با بیش از ۸ سال تجربه در طراحی و
          توسعه تجربه‌های دیجیتال. تمرکزم روی درک عمیق مسئله، تفکر محصول و تبدیل
          نیازهای پیچیده کاربران و کسب‌وکار به راهکارهایی ساده، کاربردی و قابل
          توسعه است.
        </p>

        <div className="about-specialties">
          <span>Product Thinking</span>
          <span>UX Strategy</span>
          <span>Interaction Design</span>
          <span>Design Systems</span>
        </div>
      </div>

      <div className="about-side">
        <div className="about-image-wrap">
          <img
            src="/images/about/product-experience.webp"
            alt="نمونه‌ای از تجربه طراحی محصول دیجیتال"
            width="900"
            height="1100"
            loading="lazy"
          />

          <div className="about-image-label">
            <span>DESIGN APPROACH</span>
            <strong>From complexity to clarity.</strong>
          </div>
        </div>

        <div className="about-facts">
          <div className="about-fact">
            <strong>08+</strong>
            <span>سال تجربه حرفه‌ای</span>
          </div>

          <div className="about-fact">
            <strong>04</strong>
            <span>حوزه تخصصی</span>
          </div>

          <div className="about-fact">
            <strong>01</strong>
            <span>نگاه محصول‌محور</span>
          </div>
        </div>
      </div>

      <div className="about-bottom">
        <span>FINTECH</span>
        <span>SAAS</span>
        <span>LOGISTICS</span>
        <span>E-COMMERCE</span>
      </div>
    </section>
  );
}
