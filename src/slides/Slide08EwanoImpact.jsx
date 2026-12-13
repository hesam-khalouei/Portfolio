import React, { useCallback, useEffect, useRef, useState } from 'react';

function MacbookPreview({ image, alt }) {
  const scrollRef = useRef(null);
  const [hasMoreContent, setHasMoreContent] = useState(true);

  const updateScrollState = useCallback(() => {
    const element = scrollRef.current;
    if (!element) return;

    const canScroll = element.scrollHeight > element.clientHeight + 2;

    const isAtBottom =
      element.scrollTop + element.clientHeight >= element.scrollHeight - 2;

    setHasMoreContent(canScroll && !isAtBottom);
  }, []);

  useEffect(() => {
    updateScrollState();

    const element = scrollRef.current;
    if (!element) return;

    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(element);

    return () => resizeObserver.disconnect();
  }, [updateScrollState]);

  return (
    <div className="ewano-impact__preview">
      <div
        className="ewano-impact__macbook"
        aria-label={`پیش‌نمایش اسکرول‌پذیر ${alt}`}
      >
        <div
          className={`ewano-impact__macbook-screen ${
            hasMoreContent ? 'ewano-impact__macbook-screen--has-more' : ''
          }`}
        >
          <div
            ref={scrollRef}
            className="ewano-impact__landing-scroll"
            onScroll={updateScrollState}
          >
            <img
              src={image}
              alt={alt}
              loading="lazy"
              onLoad={updateScrollState}
            />
          </div>
        </div>

        <img
          className="ewano-impact__macbook-frame"
          src="/images/ewano/macbook-mockup.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
      </div>

      <div className="ewano-impact__scroll-cue" aria-hidden="true">
        <span className="ewano-impact__scroll-cue-icon">
          <i />
          <i />
        </span>
        <span>برای مشاهده ادامه، اسکرول کنید</span>
      </div>
    </div>
  );
}

export default function Slide08EwanoImpact() {
  return (
    <section className="slide-08 ewano-impact" dir="rtl">
      <div className="ewano-impact__container">
        <header className="ewano-impact__header">
          <span className="ewano-impact__eyebrow">EWANO / PRODUCT IMPACT</span>

          <h2 className="ewano-impact__title">
            طراحی محصول، از بهبود تجربه تا خلق سرویس جدید
          </h2>

          <p className="ewano-impact__description">
            از بهینه‌سازی تجربه محصولات اعتباری و بهبود عملکرد کمپین‌ها تا طراحی
            یک تجربه اعتباری جدید از ابتدا تا انتها.
          </p>
        </header>

        <div className="ewano-impact__content">
          {/* 01 — CREDIT PRODUCT */}
          <article className="ewano-impact__result ewano-impact__result--credit">
            <div className="ewano-impact__result-heading">
              <div>
                <span className="ewano-impact__label">CREDIT PRODUCT</span>
                <h3>اعتبار ۶ قسطه</h3>
              </div>
              <span className="ewano-impact__index">۰۱</span>
            </div>

            <div className="ewano-impact__metrics">
              <div className="ewano-impact__metric">
                <span className="ewano-impact__metric-value">
                  ۸<small>همت</small>
                </span>
                <span className="ewano-impact__metric-label">
                  اعتبار تخصیص‌یافته
                </span>
              </div>

              <div className="ewano-impact__metric-divider" />

              <div className="ewano-impact__metric">
                <span className="ewano-impact__metric-value">
                  ۳<small>همت</small>
                </span>
                <span className="ewano-impact__metric-label">
                  اعتبار مصرف‌شده
                </span>
              </div>
            </div>

            <MacbookPreview
              image="/images/ewano/6pay.png"
              alt="نمای لندینگ کمپین اعتباری اوانو"
            />

            <p className="ewano-impact__result-note">
              عملکرد کمپین از هدف تعیین‌شده فراتر رفت.
            </p>
          </article>

          {/* 02 — CREDIT CAMPAIGN */}
          <article className="ewano-impact__result ewano-impact__result--campaign">
            <div className="ewano-impact__result-heading">
              <div>
                <span className="ewano-impact__label">CREDIT CAMPAIGN</span>
                <h3>کمپین اعتباری</h3>
              </div>
              <span className="ewano-impact__index">۰۲</span>
            </div>

            <div className="ewano-impact__metrics">
              <div className="ewano-impact__metric">
                <span className="ewano-impact__metric-value">
                  ۱۰<small>همت</small>
                </span>
                <span className="ewano-impact__metric-label">
                  اعتبار تخصیص‌یافته
                </span>
              </div>

              <div className="ewano-impact__metric-divider" />

              <div className="ewano-impact__metric">
                <span className="ewano-impact__metric-value">
                  ۳<small>همت</small>
                </span>
                <span className="ewano-impact__metric-label">
                  اعتبار مصرف‌شده تا زمان ثبت داده
                </span>
              </div>
            </div>

            <MacbookPreview
              image="/images/ewano/10biliard.png"
              alt="نمای لندینگ کمپین اعتباری اوانو"
            />

            <p className="ewano-impact__result-note">
              عملکرد کمپین از هدف تعیین‌شده فراتر رفت.
            </p>
          </article>

          {/* 03 — PRESTIGE CREDIT */}
          <article className="ewano-impact__result ewano-impact__result--prestige">
            <div className="ewano-impact__result-heading">
              <div>
                <span className="ewano-impact__label">
                  NEW CREDIT EXPERIENCE
                </span>
                <h3>اعتبار پرستیژ</h3>
              </div>
              <span className="ewano-impact__index">۰۳</span>
            </div>

            <div className="ewano-impact__prestige-status">
              <span className="ewano-impact__status-dot" />
              در حال توسعه
            </div>

            <MacbookPreview
              image="/images/ewano/prestige-landing.png"
              alt="لندینگ اعتبار پرستیژ"
            />

            <div className="ewano-impact__prestige-copy">
              <p>
                طراحی تجربه اعتبار پرستیژ از صفر تا صد؛ از معرفی سرویس و طراحی
                لندینگ پیج تا فلو کامل فعال‌سازی اعتبار.
              </p>

              <div className="ewano-impact__prestige-tags">
                <span>Landing Page</span>
                <span>Activation Flow</span>
                <span>End-to-End Design</span>
              </div>
            </div>
          </article>
        </div>

        <footer className="ewano-impact__footer">
          <span>EWANO CASE STUDY</span>
          <span>PRODUCT DESIGN · FINTECH</span>
        </footer>
      </div>
    </section>
  );
}
