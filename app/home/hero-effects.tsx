"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  phase: number;
  speed: number;
  isGold: boolean;
}

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars: Star[] = [];
    let frame = 0;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(bounds.width * pixelRatio);
      canvas.height = Math.round(bounds.height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      stars = Array.from(
        { length: Math.min(120, Math.floor((bounds.width * bounds.height) / 7000)) },
        () => ({
          x: Math.random() * bounds.width,
          y: Math.random() * bounds.height,
          radius: Math.random() * 1.3 + 0.35,
          opacity: Math.random() * 0.65 + 0.2,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.012 + 0.004,
          isGold: Math.random() > 0.72,
        })
      );
    };

    const draw = (time: number) => {
      const bounds = canvas.getBoundingClientRect();
      context.clearRect(0, 0, bounds.width, bounds.height);
      for (const star of stars) {
        const shimmer = reduceMotion
          ? 0.85
          : 0.55 + 0.45 * Math.sin(time * star.speed * 0.08 + star.phase);
        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fillStyle = star.isGold
          ? `rgba(226, 190, 127, ${star.opacity * shimmer})`
          : `rgba(244, 239, 230, ${star.opacity * shimmer})`;
        context.fill();
      }
      if (!reduceMotion) frame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw(0);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas aria-hidden="true" className="hero-starfield" ref={canvasRef} />;
}

export function BoardingPass() {
  const passRef = useRef<HTMLElement>(null);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${-y * 9}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x * 9}deg`);
  };

  const resetTilt = () => {
    passRef.current?.style.setProperty("--tilt-x", "0deg");
    passRef.current?.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <div className="boarding-pass-wrap">
      <article
        aria-label="CH Airlines digital boarding pass"
        className="boarding-pass starlux-card"
        onPointerLeave={resetTilt}
        onPointerMove={handlePointerMove}
        ref={passRef}
      >
        <div className="boarding-pass-heading">
          <div className="boarding-pass-airline">
            <span aria-hidden="true">✦</span>
            <span>CH AIRLINES</span>
          </div>
          <span className="flight-tag">FLT CH 2028</span>
        </div>
        <div className="flight-route">
          <div className="route-point">
            <span>ORIGIN</span>
            <strong>SEA</strong>
            <small>Seattle, WA</small>
          </div>
          <div className="route-line" aria-label="4,775 miles, trans-Pacific">
            <span>4,775 MI</span>
            <div aria-hidden="true"><i />✈<i /></div>
            <small>TRANS-PACIFIC</small>
          </div>
          <div className="route-point route-destination">
            <span>DESTINATION</span>
            <strong>HND</strong>
            <small>Tokyo, Japan</small>
          </div>
        </div>
        <div className="ticket-perforation" />
        <div className="passenger-details">
          <div className="passenger-portrait">
            <Image
              src="/illustrated-portrait.png"
              alt="Illustrated portrait of Howard Cheng"
              width={56}
              height={56}
            />
          </div>
          <div><span>PASSENGER</span><strong>CHENG / HOWARD</strong></div>
          <div><span>GATE</span><strong>UW-28</strong></div>
          <div><span>CABIN</span><strong>FIRST · CS</strong></div>
          <div><span>STATUS</span><strong>GILMAN SCHOLAR</strong></div>
        </div>
        <div className="boarding-pass-footer">
          <div className="aviation-barcode" aria-hidden="true">
            {Array.from({ length: 28 }, (_, index) => (
              <i key={index} />
            ))}
          </div>
          <span>SEQ 0028 · BOARDING</span>
        </div>
      </article>
    </div>
  );
}
