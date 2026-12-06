import React from 'react';
import '../styles/slides/slide-18.css';

export default function Slide18ITSaazPlatforms() {
  return (
    <section className="slide-18 itsaaz-platforms" dir="rtl">
      <div className="itsaaz-platforms__container">
        <header className="itsaaz-platforms__header">
          <div>
            <span className="itsaaz-platforms__eyebrow">
              IT SAAZ / B2B & MANAGEMENT PLATFORMS
            </span>

            <h2 className="itsaaz-platforms__title">
              طراحی ابزارهای دیجیتال برای کسب‌وکارها
            </h2>

            <p className="itsaaz-platforms__description">
              در کنار تجربه موبایلی کاربران، روی طراحی پنل‌هایی برای تعامل
              سازمان‌ها با سرویس‌ها و مدیریت فعالیت دفاتر پیشخوان کار کردم.
            </p>
          </div>

          <span className="itsaaz-platforms__index">03 / 04</span>
        </header>

        <div className="itsaaz-platforms__projects">
          <article className="itsaaz-platforms__project itsaaz-platforms__project--ithub">
            <div className="itsaaz-platforms__project-header">
              <div>
                <span className="itsaaz-platforms__project-number">
                  PROJECT 01
                </span>
                <h3>IT Hub</h3>
                <p>پلتفرم فروش و مدیریت API</p>
              </div>

              <span className="itsaaz-platforms__project-type">
                B2B PLATFORM
              </span>
            </div>

            <div className="itsaaz-platforms__project-visual itsaaz-platforms__project-visual--ithub">
              <img
                src="/images/itsaaz/ithub01.png"
                alt="نمای پنل IT Hub"
                loading="lazy"
              />
            </div>

            <div className="itsaaz-platforms__project-description">
              <span className="itsaaz-platforms__description-marker" />
              <p>
                طراحی پنلی برای ارائه، فروش و مدیریت APIها با مخاطب کسب‌وکارها و
                سازمان‌ها.
              </p>
            </div>
          </article>

          <article className="itsaaz-platforms__project itsaaz-platforms__project--pishkhan">
            <div className="itsaaz-platforms__project-header">
              <div>
                <span className="itsaaz-platforms__project-number">
                  PROJECT 02
                </span>
                <h3>پنل دفاتر پیشخوان</h3>
                <p>ابزار مدیریت و ارائه خدمات</p>
              </div>

              <span className="itsaaz-platforms__project-type">
                MANAGEMENT PANEL
              </span>
            </div>

            <div className="itsaaz-platforms__project-visual itsaaz-platforms__project-visual--pishkhan">
              <img
                src="/images/itsaaz/dashboard.png"
                alt="نمای پنل دفاتر پیشخوان"
                loading="lazy"
              />
            </div>

            <div className="itsaaz-platforms__project-description">
              <span className="itsaaz-platforms__description-marker" />
              <p>
                طراحی پنلی برای استفاده دفاتر پیشخوان در ارائه خدمات دیجیتال به
                مراجعان.
              </p>
            </div>

            <div className="itsaaz-platforms__metric">
              <span className="itsaaz-platforms__metric-value">۱۳,۰۰۰</span>
              <div>
                <strong>دفتر پیشخوان</strong>
                <span>استفاده‌کننده از سامانه در مقاطع مختلف</span>
              </div>
            </div>
          </article>
        </div>

        <div className="itsaaz-platforms__bottom-note">
          <span className="itsaaz-platforms__bottom-line" />
          <p>
            طراحی تجربه برای دو گروه متفاوت از کاربران: سازمان‌ها و کسب‌وکارها،
            و دفاتر ارائه‌دهنده خدمات.
          </p>
        </div>

        <footer className="itsaaz-platforms__footer">
          <span>IT SAAZ CASE STUDY</span>
          <span>B2B PLATFORM · MANAGEMENT EXPERIENCE</span>
        </footer>
      </div>
    </section>
  );
}
