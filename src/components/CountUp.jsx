"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const BANGLA_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function formatNumber(value, bangla) {
  const text = String(Math.round(value));
  return bangla ? text.replace(/\d/g, (d) => BANGLA_DIGITS[d]) : text;
}

/**
 * Counts from 0 up to `to` the first time it scrolls into view.
 * Screen readers and crawlers get the final value straight away; the
 * animated digits are aria-hidden. Honours prefers-reduced-motion.
 */
export default function CountUp({
  to,
  suffix = "",
  bangla = false,
  duration = 1.8,
  className,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    let frame;
    let start;
    const tick = (now) => {
      if (start === undefined) start = now;
      const progress = Math.min((now - start) / (duration * 1000), 1);
      // easeOutExpo: fast start, gentle landing on the final number
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(to * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, to, duration]);

  const shown = reduceMotion ? to : value;
  const finalText = `${formatNumber(to, bangla)}${suffix}`;

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{finalText}</span>
      <span aria-hidden="true" className="tabular-nums">
        {formatNumber(shown, bangla)}
        {suffix}
      </span>
    </span>
  );
}
