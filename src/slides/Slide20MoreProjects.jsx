import ProjectCard from '../components/ProjectCard';

export default function Slide20MoreProjects() {
  return (
    <section className="slide-20 more-projects" dir="rtl">
      <div className="more-projects__container">
        <header className="more-projects__header">
          <div>
            <span className="more-projects__eyebrow">
              SELECTED WORK / DIGITAL EXPERIENCES
            </span>
            <h2 className="more-projects__title">
              طراحی برای تجربه‌های متفاوت
            </h2>
            <p className="more-projects__description">
              از خدمات حقوقی آنلاین تا پلتفرم‌های گردشگری و سفر.
            </p>
          </div>
          <span className="more-projects__index">02 / 02</span>
        </header>

        <div className="more-projects__projects">
          <ProjectCard
            number="01"
            category="DIGITAL LEGAL SERVICES"
            image="/images/other/bonyad-vokala.png"
            imageAlt="نمایی از وب‌سایت بنیاد وکلا"
            title="بنیاد وکلا"
            description="تجربه‌ای دیجیتال در حوزه خدمات حقوقی و مشاوره آنلاین."
            scrollableImage
          />

          <ProjectCard
            number="02"
            category="TRAVEL & TOURISM"
            image="/images/other/hudhud.png"
            imageAlt="نمایی از وب‌سایت هدهد"
            title="هدهد"
            description="وب‌سایت خدمات گردشگری، تور و پرواز."
            scrollableImage
          />
        </div>

        <div className="more-projects__bottom">
          <span />
          <p>
            تجربه طراحی در محصولات و سرویس‌هایی با نیازها و زمینه‌های متفاوت.
          </p>
        </div>

        <footer className="more-projects__footer">
          <span>SELECTED PROJECTS</span>
          <span>PRODUCT DESIGN PORTFOLIO</span>
        </footer>
      </div>
    </section>
  );
}
