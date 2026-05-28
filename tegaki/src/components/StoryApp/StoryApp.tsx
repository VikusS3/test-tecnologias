import { useState, useCallback } from "react";
import { pages } from "../../data/story";
import CoverPage from "../CoverPage/CoverPage";
import StoryPage from "../StoryPage/StoryPage";
import PageNavigation from "../PageNavigation/PageNavigation";
import ProgressBar from "../ProgressBar/ProgressBar";
import "./StoryApp.css";

export default function StoryApp() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [pageVersion, setPageVersion] = useState(0);

  const totalPages = pages.length;

  const goToPage = useCallback(
    (next: number) => {
      if (isTransitioning) return;
      if (next < 0 || next >= totalPages) return;

      setDirection(next > currentPage ? "next" : "prev");
      setIsTransitioning(true);

      setTimeout(() => {
        setCurrentPage(next);
        setPageVersion((v) => v + 1);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setIsTransitioning(false);
          });
        });
      }, 380);
    },
    [currentPage, totalPages, isTransitioning]
  );

  const handlePrev = useCallback(
    () => goToPage(currentPage - 1),
    [goToPage, currentPage]
  );
  const handleNext = useCallback(
    () => goToPage(currentPage + 1),
    [goToPage, currentPage]
  );

  const handleBegin = useCallback(
    () => goToPage(1),
    [goToPage]
  );

  const transitionClass = isTransitioning
    ? direction === "next"
      ? "transitioning-next"
      : "transitioning-prev"
    : "";

  return (
    <div className={`story-app ${transitionClass}`}>
      <div className="book-spine" />

      <div className="story-viewport">
        {pages.map((page, i) => {
          if (i === 0) {
            return (
              <CoverPage
                key={page.id}
                visible={!isTransitioning && i === currentPage}
                onBegin={handleBegin}
              />
            );
          }
          return (
            <StoryPage
              key={page.id}
              page={page}
              visible={!isTransitioning && i === currentPage}
              pageNumber={i}
              isFirstContentPage={i === 1}
              animationKey={pageVersion}
            />
          );
        })}
      </div>

      <ProgressBar currentPage={currentPage} totalPages={totalPages} />
      <PageNavigation
        currentPage={currentPage}
        totalPages={totalPages}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
