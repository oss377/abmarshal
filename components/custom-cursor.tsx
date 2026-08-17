"use client";

import { useEffect, useRef, useState } from "react";

const LERP = (a: number, b: number, t: number) => a + (b - a) * t;
const DOT_SPEED = 0.25;
const RING_SPEED = 0.12;

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const raf = useRef<number>(0);
  const [active, setActive] = useState(false);
  const [cursorType, setCursorType] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    if (mq.matches) return;

    setActive(true);
    document.body.style.cursor = "none";

    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const el = target.closest("[data-cursor]");
      if (el) {
        setCursorType(el.getAttribute("data-cursor"));
      } else {
        setCursorType(null);
      }
    };

    const animate = () => {
      dotPos.current.x = LERP(dotPos.current.x, mouse.current.x, DOT_SPEED);
      dotPos.current.y = LERP(dotPos.current.y, mouse.current.y, DOT_SPEED);
      ringPos.current.x = LERP(ringPos.current.x, mouse.current.x, RING_SPEED);
      ringPos.current.y = LERP(ringPos.current.y, mouse.current.y, RING_SPEED);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.current.x - 4}px, ${dotPos.current.y - 4}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x - 20}px, ${ringPos.current.y - 20}px)`;
      }

      raf.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);
    raf.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      cancelAnimationFrame(raf.current);
      document.body.style.cursor = "";
    };
  }, []);

  if (!active) return null;

  const isExpanded = cursorType === "view" || cursorType === "click";
  const label = cursorType === "view" ? "VIEW" : cursorType === "click" ? "CLICK" : "";

  return (
    <>
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{ opacity: isExpanded ? 0 : 1 }}
      />
      <div
        ref={ringRef}
        className={`cursor-ring${isExpanded ? " expanded" : ""}`}
      >
        <span ref={labelRef} className="cursor-label">
          {label}
        </span>
      </div>
    </>
  );
}
