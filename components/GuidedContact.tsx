"use client";

import { useEffect, useRef, useState } from "react";
import { contactPaths, email } from "@/content/site";

export default function GuidedContact() {
  const [pathIndex, setPathIndex] = useState<number | null>(null);
  const [detail, setDetail] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const interacted = useRef(false);

  const path = pathIndex === null ? null : contactPaths[pathIndex];

  // After each answer, move focus to the question that just appeared.
  useEffect(() => {
    if (interacted.current) heading.current?.focus({ preventScroll: true });
  }, [pathIndex, detail]);

  const answer = (nextPath: number | null, nextDetail: string | null) => {
    interacted.current = true;
    setPathIndex(nextPath);
    setDetail(nextDetail);
  };

  const body = path && detail ? `Hi Parth,\n\n${path.opening}: ${detail.toLowerCase()}.\n\n` : "";
  const href = path
    ? `mailto:${email}?subject=${encodeURIComponent(path.subject)}&body=${encodeURIComponent(body)}`
    : "";

  return (
    <div className="guide">
      {path && (
        <ol className="guide-answers" aria-label="Your answers">
          <li>
            <span>{path.answer}</span>
            <button type="button" onClick={() => answer(null, null)}>
              Change<span className="sr-only"> what brings you here</span>
            </button>
          </li>
          {detail && (
            <li>
              <span>{detail}</span>
              <button type="button" onClick={() => answer(pathIndex, null)}>
                Change<span className="sr-only"> the detail</span>
              </button>
            </li>
          )}
        </ol>
      )}

      {!path && (
        <>
          <h3 ref={heading} tabIndex={-1}>What brings you here?</h3>
          <div className="guide-options">
            {contactPaths.map((option, index) => (
              <button type="button" key={option.answer} onClick={() => answer(index, null)}>
                {option.answer}
              </button>
            ))}
          </div>
        </>
      )}

      {path && !detail && (
        <>
          <h3 ref={heading} tabIndex={-1}>{path.question}</h3>
          <div className="guide-options">
            {path.options.map((option) => (
              <button type="button" key={option} onClick={() => answer(pathIndex, option)}>
                {option}
              </button>
            ))}
          </div>
        </>
      )}

      {path && detail && (
        <>
          <h3 ref={heading} tabIndex={-1}>Your email is started.</h3>
          <p className="guide-draft">{body.trim()}</p>
          <a className="button" href={href}>Open it in your email app</a>
        </>
      )}
    </div>
  );
}
