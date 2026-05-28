import { useCallback, useEffect } from "react";
import "./PageNavigation.css";

interface PageNavigationProps {
  currentPage: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
}

export default function PageNavigation({
  currentPage,
  totalPages,
  onPrev,
  onNext,
}: PageNavigationProps) {
  const isFirst = currentPage === 0;
  const isLast = currentPage === totalPages - 1;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        onPrev();
      } else if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        onNext();
      }
    },
    [onPrev, onNext]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <nav className="page-navigation" aria-label="Page navigation">
      <button
        className={`nav-btn nav-prev ${isFirst ? "disabled" : ""}`}
        onClick={onPrev}
        disabled={isFirst}
        aria-label="Previous page"
        type="button"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="nav-icon">
          <path d="M9 11L5 7L9 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="nav-btn-label">Back</span>
      </button>

      <div className="nav-center">
        <span className="nav-current">{currentPage + 1}</span>
        <span className="nav-separator">/</span>
        <span className="nav-total">{totalPages}</span>
      </div>

      <button
        className={`nav-btn nav-next ${isLast ? "disabled" : ""}`}
        onClick={onNext}
        disabled={isLast}
        aria-label={isLast ? "Finished" : "Next page"}
        type="button"
      >
        <span className="nav-btn-label">{isLast ? "Close" : "Next"}</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="nav-icon">
          <path d="M5 3L9 7L5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </nav>
  );
}
