import ProgressBar from './ProgressBar';
import SlideNavigation from './SlideNavigation';

export default function Footer({ current, total, onPrevious, onNext }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-credit">
          <span>DESIGNED BY</span>
          <strong>AMIRHESAM KHALOUEI</strong>
        </div>

        <div className="footer-progress">
          <ProgressBar current={current} total={total} />
        </div>

        <SlideNavigation
          current={current}
          total={total}
          onPrevious={onPrevious}
          onNext={onNext}
        />
      </div>
    </footer>
  );
}
