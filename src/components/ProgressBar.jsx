export default function ProgressBar({ current, total }) {
  const progress = total ? (current / total) * 100 : 0;

  return (
    <div
      className="progress-track"
      role="progressbar"
      aria-valuenow={current}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-label="میزان پیشرفت پورتفولیو">
      <div className="progress-fill" style={{ width: `${progress}%` }} />
    </div>
  );
}
