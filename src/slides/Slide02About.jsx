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
          من امیرحسام خالویی هستم؛ طراح محصول با بیش از ۸ سال تجربه در طراحی
          محصولات دیجیتال. در این مسیر روی محصولاتی در حوزه‌های فین‌تک، لجستیک،
          تجارت الکترونیک و خدمات دیجیتال کار کرده‌ام.
        </p>

        <p className="about-description">
          تمرکز من فقط طراحی رابط نیست؛ تلاش می‌کنم مسئله را از نگاه کاربر،
          کسب‌وکار و تیم فنی ببینم و از دل این سه نگاه، تجربه‌ای روشن و قابل
          استفاده بسازم. در سال‌های اخیر، توسعه سیستم‌های طراحی و هدایت تیم
          طراحی هم بخشی از مسیر حرفه‌ای من بوده است.
        </p>

        <div className="about-specialties">
          <span>Product Thinking</span>
          <span>UX Strategy</span>
          <span>Interaction Design</span>
          <span>Design Systems</span>
        </div>
      </div>

      <div className="about-side">
        <div className="about-image-wrap about-visual-panel">
          <span className="about-visual-index">8+</span>
          <span className="about-visual-label">YEARS OF EXPERIENCE</span>

          <div className="about-visual-statement">
            <span>THINK</span>
            <span>DESIGN</span>
            <span>BUILD</span>
          </div>

          <div className="about-visual-caption">
            <span>PRODUCT DESIGN</span>
            <strong>From complexity to clarity.</strong>
          </div>
        </div>

        <div className="about-facts">
          <div className="about-fact">
            <strong>8+</strong>
            <span>سال تجربه حرفه‌ای</span>
          </div>

          <div className="about-fact">
            <strong>4</strong>
            <span>حوزه کاری</span>
          </div>

          <div className="about-fact">
            <strong>1</strong>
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
