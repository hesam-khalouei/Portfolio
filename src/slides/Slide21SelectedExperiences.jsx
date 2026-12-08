import ProjectCard from '../components/ProjectCard';

export default function Slide21SelectedExperiences() {
  return (
    <section className="slide-21 more-projects" dir="rtl">
      <div className="more-projects__container">
        <header className="more-projects__header">
          <div>
            <span className="more-projects__eyebrow">
              SELECTED WORK / CAMPAIGNS & PLATFORMS
            </span>

            <h2 className="more-projects__title">
              طراحی برای تجربه‌های دیجیتال متفاوت
            </h2>

            <p className="more-projects__description">
              از تجربه‌های تعاملی کمپین‌های بزرگ تا بازطراحی پلتفرم‌های تخصصی.
            </p>
          </div>

          <span className="more-projects__index">03 / 03</span>
        </header>

        <div className="more-projects__projects">
          <ProjectCard
            number="01"
            category="GAMIFICATION / UI DESIGN"
            image="/images/other/mci-world-cup.png"
            imageAlt="نمایی از رابط کاربری گیمیفیکیشن جام جهانی همراه اول"
            title="گیمیفیکیشن جام جهانی"
            description="طراحی رابط کاربری و صفحات تجربه گیمیفیکیشن کمپین جام جهانی همراه اول، در دوران همکاری با اوانو."
          />

          <ProjectCard
            number="02"
            category="CONFERENCE / WEB DESIGN"
            image="/images/other/conference2go.png"
            imageAlt="نمایی از وب‌سایت اصلی Conference2Go"
            title="Conference2Go"
            description="بازطراحی تجربه کاربری و رابط کاربری چند وب‌سایت در حوزه کنفرانس و رویداد، با نمایش وب‌سایت اصلی."
          />
        </div>

        <div className="more-projects__bottom">
          <span />
          <p>
            تجربه طراحی در کمپین‌ها، پلتفرم‌ها و محصولات با زمینه‌های متفاوت.
          </p>
        </div>

        <footer className="more-projects__footer">
          <span>SELECTED EXPERIENCES</span>
          <span>PRODUCT DESIGN PORTFOLIO</span>
        </footer>
      </div>
    </section>
  );
}
