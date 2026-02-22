import React, { useEffect, useRef } from "react";
import "./login.css";

/**
 * Minions group - three characters made with inline SVG.
 * Props:
 *  - focused: which input focused ("username" | "password" | "")
 *  - username, password: not directly used but available
 *  - showPassword: boolean -> right minion turns away
 *  - shake: boolean -> middle minion shows sad expression
 */

export default function Minions({ focused, username, password, showPassword, shake }) {
  const leftLeftPupil = useRef(null);
  const leftRightPupil = useRef(null);

  const centerLeftPupil = useRef(null);
  const centerRightPupil = useRef(null);

  const rightLeftPupil = useRef(null);
  const rightRightPupil = useRef(null);

  // make a helper to move a pair of pupils toward cursor
  useEffect(() => {
    function movePair(p1, p2, e) {
      [p1, p2].forEach((pupil) => {
        if (!pupil) return;
        const eyeBox = pupil.parentElement.getBoundingClientRect();
        const centerX = eyeBox.left + eyeBox.width / 2;
        const centerY = eyeBox.top + eyeBox.height / 2;
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const angle = Math.atan2(dy, dx);
        const max = 5; // max px
        const px = Math.cos(angle) * max;
        const py = Math.sin(angle) * max;
        pupil.style.transform = `translate(${px}px, ${py}px)`;
      });
    }

    function onMove(e) {
      // left minion watches the cursor more actively
      movePair(leftLeftPupil.current, leftRightPupil.current, e);
      // center and right slightly less
      movePair(centerLeftPupil.current, centerRightPupil.current, e);
      movePair(rightLeftPupil.current, rightRightPupil.current, e);
    }

    document.addEventListener("mousemove", onMove);
    return () => document.removeEventListener("mousemove", onMove);
  }, []);

  // choose mouth for center minion
  const centerMouth = shake ? "MouthSad" : focused === "username" ? "MouthSmile" : "MouthFlat";
  const leftMouth = focused === "username" ? "MouthSmile" : "MouthFlat";
  // right minion turns away when showPassword is true (handled via CSS class)

  return (
    <div className="minions-col">
      {/* Left minion */}
      <div className={`minion minion-left ${focused === "username" ? "happy" : ""}`}>
        <svg viewBox="0 0 120 140" className="minion-svg" aria-hidden>
          {/* body */}
          <g>
            <ellipse cx="60" cy="80" rx="46" ry="54" fill="#FFD33D" />
            {/* goggle strap */}
            <rect x="4" y="60" width="112" height="14" fill="#2d2d2d" rx="6" />
            {/* goggle left */}
            <g transform="translate(26,54)">
              <circle cx="0" cy="0" r="18" fill="#fff" stroke="#bfbfbf" strokeWidth="3" transform="translate(0,0)" />
              <circle cx="0" cy="0" r="8" fill="#222" ref={leftLeftPupil} className="pupil" />
            </g>
            {/* goggle right */}
            <g transform="translate(74,54)">
              <circle cx="0" cy="0" r="18" fill="#fff" stroke="#bfbfbf" strokeWidth="3" transform="translate(0,0)" />
              <circle cx="0" cy="0" r="8" fill="#222" ref={leftRightPupil} className="pupil" />
            </g>
            {/* mouth */}
            <g transform="translate(60,100)" className="mouth-group">
              {leftMouth === "MouthSmile" ? (
                <path d="M -18 0 Q 0 18 18 0" stroke="#5b5b5b" strokeWidth="4" fill="none" strokeLinecap="round" />
              ) : (
                <path d="M -12 -2 Q 0 6 12 -2" stroke="#5b5b5b" strokeWidth="3" fill="none" strokeLinecap="round" />
              )}
            </g>
          </g>
        </svg>
      </div>

      {/* Center minion */}
      <div className={`minion minion-center ${shake ? "sad" : ""}`}>
        <svg viewBox="0 0 120 140" className="minion-svg" aria-hidden>
          <g>
            <ellipse cx="60" cy="80" rx="46" ry="54" fill="#FFD33D" />
            <rect x="4" y="60" width="112" height="14" fill="#2d2d2d" rx="6" />
            <g transform="translate(26,54)">
              <circle cx="0" cy="0" r="18" fill="#fff" stroke="#bfbfbf" strokeWidth="3" />
              <circle cx="0" cy="0" r="8" fill="#222" ref={centerLeftPupil} className="pupil" />
            </g>
            <g transform="translate(74,54)">
              <circle cx="0" cy="0" r="18" fill="#fff" stroke="#bfbfbf" strokeWidth="3" />
              <circle cx="0" cy="0" r="8" fill="#222" ref={centerRightPupil} className="pupil" />
            </g>

            <g transform="translate(60,100)" className="mouth-group">
              {centerMouth === "MouthSad" ? (
                <path d="M -12 -2 Q 0 -12 12 -2" stroke="#5b5b5b" strokeWidth="4" fill="none" strokeLinecap="round" />
              ) : centerMouth === "MouthSmile" ? (
                <path d="M -18 0 Q 0 18 18 0" stroke="#5b5b5b" strokeWidth="4" fill="none" strokeLinecap="round" />
              ) : (
                <path d="M -12 -2 Q 0 6 12 -2" stroke="#5b5b5b" strokeWidth="3" fill="none" strokeLinecap="round" />
              )}
            </g>
          </g>
        </svg>
      </div>

      {/* Right minion */}
      <div className={`minion minion-right ${showPassword ? "turn-away" : ""} ${focused === "password" ? "shy" : ""}`}>
        <svg viewBox="0 0 120 140" className="minion-svg" aria-hidden>
          <g>
            <ellipse cx="60" cy="80" rx="46" ry="54" fill="#FFD33D" />
            <rect x="4" y="60" width="112" height="14" fill="#2d2d2d" rx="6" />
            <g transform="translate(26,54)">
              <circle cx="0" cy="0" r="18" fill="#fff" stroke="#bfbfbf" strokeWidth="3" />
              <circle cx="0" cy="0" r="8" fill="#222" ref={rightLeftPupil} className="pupil" />
            </g>
            <g transform="translate(74,54)">
              <circle cx="0" cy="0" r="18" fill="#fff" stroke="#bfbfbf" strokeWidth="3" />
              <circle cx="0" cy="0" r="8" fill="#222" ref={rightRightPupil} className="pupil" />
            </g>

            <g transform="translate(60,100)" className="mouth-group">
              {/* simple flat mouth */}
              <path d="M -12 -2 Q 0 6 12 -2" stroke="#5b5b5b" strokeWidth="3" fill="none" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
