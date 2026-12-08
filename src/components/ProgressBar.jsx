export default function ProgressBar({ current, total }) {
  const progress = total
    ? Math.min(100, Math.max(0, (current / total) * 100))
    : 0;

  return (
    <div
      className="progress-track"
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuetext={`${current} از ${total} اسلاید`}
      aria-label="میزان پیشرفت پورتفولیو"
    >
      <div className="progress-fill" style={{ width: `${progress}%` }} />
    </div>
  );
}
