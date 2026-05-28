import "./ProgressBar.css";

interface ProgressBarProps {
  currentPage: number;
  totalPages: number;
}

export default function ProgressBar({ currentPage, totalPages }: ProgressBarProps) {
  const progress = ((currentPage + 1) / totalPages) * 100;

  return (
    <div
      className="progress-bar"
      role="progressbar"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
        <div className="progress-glow" style={{ left: `${progress}%` }} />
      </div>
      <div className="progress-chapters">
        {Array.from({ length: totalPages }, (_, i) => (
          <span
            key={i}
            className={`chapter-marker ${i <= currentPage ? "read" : ""} ${i === currentPage ? "active" : ""}`}
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
}
