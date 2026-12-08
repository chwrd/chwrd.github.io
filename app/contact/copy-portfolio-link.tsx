"use client";

import { useEffect, useRef, useState } from "react";

const portfolioUrl = "https://chwrd.github.io/";

export default function CopyPortfolioLink() {
  const [message, setMessage] = useState("");
  const timeoutRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    },
    []
  );

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(portfolioUrl);
      setMessage("Portfolio URL copied");
    } catch {
      setMessage(`Copy unavailable — visit ${portfolioUrl}`);
    }

    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setMessage(""), 3000);
  };

  return (
    <>
      <button className="contact-share-card" type="button" onClick={copyLink}>
        <span>SHARE DISPATCH</span>
        <strong>Copy Link ⎘</strong>
        <small>{portfolioUrl}</small>
      </button>
      <div className={`share-toast${message ? " visible" : ""}`} role="status" aria-live="polite">
        <span aria-hidden="true">✦</span>
        {message}
      </div>
    </>
  );
}
