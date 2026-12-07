import ProjectCard from '../components/ProjectCard';

export default function Slide19SelectedProjects() {
  return (
    <section className="slide-19 selected-projects" dir="rtl">
      <div className="selected-projects__container">
        <header className="selected-projects__header">
          <div>
            <span className="selected-projects__eyebrow">
              SELECTED WORK / OTHER PROJECTS
            </span>
            <h2 className="selected-projects__title">
              تجربه‌هایی فراتر از کیس‌استادی‌های اصلی
            </h2>
            <p className="selected-projects__description">
              در کنار پروژه‌های اصلی، تجربه طراحی در حوزه‌های دیگری از خدمات
              دیجیتال و محصولات سازمانی.
            </p>
          </div>
          <span className="selected-projects__index">01 / 02</span>
        </header>

        <div className="selected-projects__grid">
          <ProjectCard
            number="01"
            category="INSURANCE"
            image="/images/other/daydar.png"
            imageAlt="تصویر پروژه بیمه دی"
            title="بیمه دی"
          />
          <ProjectCard
            number="02"
            category="DATA & DASHBOARD"
            image="/images/other/shahrdari.png"
            imageAlt="تصویر داشبورد شهرداری"
            title="داشبورد شهرداری"
          />
        </div>

        <div className="selected-projects__bottom">
          <span className="selected-projects__bottom-line" />
          <p>
            مجموعه‌ای از تجربه‌های طراحی در حوزه‌های مختلف محصول و خدمات
            دیجیتال.
          </p>
        </div>
        <footer className="selected-projects__footer">
          <span>SELECTED PROJECTS</span>
          <span>PRODUCT DESIGN PORTFOLIO</span>
        </footer>
      </div>
    </section>
  );
}
