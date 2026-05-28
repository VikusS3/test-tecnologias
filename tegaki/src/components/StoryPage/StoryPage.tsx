import { TegakiRenderer } from "tegaki";
import rawBundle from "tegaki/fonts/caveat";
import type { TegakiBundle } from "tegaki";
import type { StoryPageData } from "../../data/story";
import "./StoryPage.css";

const bundle = rawBundle as unknown as TegakiBundle;

interface StoryPageProps {
  page: StoryPageData;
  visible: boolean;
  pageNumber: number;
  isFirstContentPage: boolean;
  animationKey: number;
}

export default function StoryPage({ page, visible, pageNumber, isFirstContentPage, animationKey }: StoryPageProps) {
  const romanNumeral = toRoman(pageNumber);

  return (
    <div
      className={`story-page ${visible ? "visible" : "hidden"}`}
      aria-hidden={!visible}
    >
      <div className="page-grain" />
      <div className="page-shadow-left" />
      <div className="page-shadow-right" />

      <div className="story-page-inner">
        <div className="page-header">
          <span className="page-header-line" />
          <span className="page-header-num">{romanNumeral}</span>
          <span className="page-header-line" />
        </div>

        <div className="story-chapter">
          <div className="story-chapter-label">
            {isFirstContentPage ? "Prologue" : `Chapter ${pageNumber - 1}`}
          </div>
          <h2 className="story-chapter-title">
            {isFirstContentPage ? (
              <TegakiRenderer
                key={`title-${animationKey}`}
                font={bundle}
                time={{ mode: "uncontrolled", speed: 1.5, loop: false }}
                effects={{
                  glow: { radius: 8, color: "#c9a84c" },
                  pressureWidth: true,
                }}
                style={{ fontSize: 32, lineHeight: 1.25, letterSpacing: "0.01em" }}
              >
                {page.title}
              </TegakiRenderer>
            ) : (
              <TegakiRenderer
                key={`title-${animationKey}`}
                font={bundle}
                time={{ mode: "uncontrolled", speed: 1.4, loop: false }}
                effects={{
                  glow: { radius: 8, color: "#c9a84c" },
                  pressureWidth: true,
                }}
                style={{ fontSize: 28, lineHeight: 1.25, letterSpacing: "0.01em" }}
              >
                {page.title}
              </TegakiRenderer>
            )}
          </h2>
          <div className="chapter-rule" />
        </div>

        <div className="story-paragraphs">
          {page.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="story-paragraph"
              style={{ animationDelay: `${0.2 + i * 0.12}s` }}
            >
              {i === 0 && (
                <span className="drop-cap" aria-hidden>
                  {paragraph.charAt(0)}
                </span>
              )}
              {i === 0 ? paragraph.slice(1) : paragraph}
            </p>
          ))}
        </div>

        {page.quote && (
          <figure className="story-quote">
            <div className="quote-gutter" />
            <div className="quote-content">
              <div className="quote-mark" aria-hidden>&ldquo;</div>
              <blockquote className="quote-text">{page.quote.text}</blockquote>
              <figcaption className="quote-attribution">
                &mdash; <cite>{page.quote.attribution}</cite>
              </figcaption>
            </div>
          </figure>
        )}

        <div className="page-footer">
          <span className="footer-ornament">&loz;</span>
        </div>
      </div>
    </div>
  );
}

function toRoman(n: number): string {
  const map: [number, string][] = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
    [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
    [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];
  let result = "";
  let remaining = n;
  for (const [value, numeral] of map) {
    while (remaining >= value) {
      result += numeral;
      remaining -= value;
    }
  }
  return result;
}
