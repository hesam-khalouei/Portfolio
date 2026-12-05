import React from 'react';

export default function Slide20PostexDesignSystem() {
  return (
    <section className="slide-20">
      <div className="system-topline">
        <span>DESIGN INFRASTRUCTURE / 04</span>
        <span>POSTEX DESIGN SYSTEM</span>
      </div>

      <div className="system-intro">
        <span className="system-eyebrow">BUILDING A CONSISTENT FOUNDATION</span>
        <h2>
          طراحی یکپارچه،
          <br />
          <em>از یک سیستم مشترک شروع می‌شود.</em>
        </h2>
        <p>
          در نقش Team Lead Design، مسئولیت ساخت و مدیریت Design System پستکس را
          برعهده داشتم؛ زیرساختی برای ایجاد زبان بصری و رفتاری منسجم در محصولات
          و تجربه‌های مختلف.
        </p>
      </div>

      <div className="system-architecture">
        <div className="system-layer system-foundation">
          <div className="system-layer-index">01</div>
          <div className="system-layer-copy">
            <span>FOUNDATIONS</span>
            <h3>پایه‌های طراحی</h3>
            <p>رنگ، تایپوگرافی، فاصله‌گذاری و قواعد بصری</p>
          </div>
          <div className="system-foundation-samples">
            <i />
            <i />
            <i />
            <i />
            <span>Aa</span>
          </div>
        </div>

        <div className="system-layer system-components">
          <div className="system-layer-index">02</div>
          <div className="system-layer-copy">
            <span>COMPONENTS</span>
            <h3>کامپوننت‌های مشترک</h3>
            <p>الگوهای قابل استفاده مجدد در رابط کاربری</p>
          </div>
          <div className="system-component-samples">
            <i />
            <i />
            <i />
          </div>
        </div>

        <div className="system-layer system-patterns">
          <div className="system-layer-index">03</div>
          <div className="system-layer-copy">
            <span>DESIGN PATTERNS</span>
            <h3>الگوهای تجربه</h3>
            <p>ساختارهای مشترک برای طراحی تجربه‌های محصول</p>
          </div>
          <div className="system-pattern-samples">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>

      <div className="system-footer-note">
        <strong>MY RESPONSIBILITY</strong>
        <span>ساخت، توسعه و مدیریت Design System</span>
      </div>
    </section>
  );
}
