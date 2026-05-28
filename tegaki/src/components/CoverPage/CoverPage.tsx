import { TegakiRenderer } from "tegaki";
import rawBundle from "tegaki/fonts/caveat";
import type { TegakiBundle } from "tegaki";
import "./CoverPage.css";

const bundle = rawBundle as unknown as TegakiBundle;

interface CoverPageProps {
  visible: boolean;
  onBegin: () => void;
}

export default function CoverPage({ visible, onBegin }: CoverPageProps) {
  return (
    <div
      className={`cover-page ${visible ? "visible" : "hidden"}`}
      aria-hidden={!visible}
    >
      <div className="cover-vignette" />
      <div className="cover-grain" />

      <div className="cover-border-outer" />
      <div className="cover-border-inner" />

      <div className="cover-content">
        <div className="cover-superscript">The Archive &mdash; An Interactive Chronicle</div>

        <div className="cover-title-block">
          <div className="cover-title-ornament top">
            <span className="ornament-line" />
            <span className="ornament-diamond" />
            <span className="ornament-line" />
          </div>

          <div className="cover-title">
            <TegakiRenderer
              font={bundle}
              time={{ mode: "uncontrolled", speed: 1.1, loop: false }}
              effects={{
                glow: { radius: 14, color: "#c9a84c" },
                pressureWidth: true,
                taper: { startLength: 0.1, endLength: 0.08 },
              }}
              style={{ fontSize: 76, lineHeight: 1.15, letterSpacing: "0.02em" }}
            >
              World War II
            </TegakiRenderer>
          </div>

          <div className="cover-title-ornament bottom">
            <span className="ornament-line" />
            <span className="ornament-diamond" />
            <span className="ornament-line" />
          </div>
        </div>

        <p className="cover-subtitle">
          A Story of Courage, Change, and Hope
        </p>

        <p className="cover-dates">1939 &ndash; 1945</p>

        <div className="cover-divider">
          <span className="divider-dot" />
          <span className="divider-line" />
          <span className="divider-dot" />
        </div>

        <button className="cover-cta" onClick={onBegin} type="button">
          <span className="cta-ring" />
          <span className="cta-text">Open the Archive</span>
          <span className="cta-arrow">&rarr;</span>
        </button>
      </div>

      <div className="cover-footer">
        <span className="footer-note">An educational presentation</span>
      </div>
    </div>
  );
}
