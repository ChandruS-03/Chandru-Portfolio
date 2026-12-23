"use client";

import { useEffect, useRef } from "react";

type CursorMode = "default" | "pointer" | "card" | "text";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], select, label[for], summary, [data-cursor="pointer"]';
const TEXT_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, [contenteditable="true"]';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rippleLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointerQuery = window.matchMedia("(pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointerQuery.matches || reducedMotionQuery.matches) {
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    const rippleLayer = rippleLayerRef.current;
    if (!dot || !ring || !rippleLayer) return;

    const root = document.documentElement;
    let rafId = 0;
    let isVisible = false;
    let isOverIframe = false;
    let isPressed = false;
    let mode: CursorMode = "default";
    let activeCard: HTMLElement | null = null;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    const updateClasses = () => {
      const shouldShow = isVisible && !isOverIframe;
      root.classList.toggle("custom-cursor-active", shouldShow);
      dot.dataset.visible = shouldShow ? "true" : "false";
      ring.dataset.visible = shouldShow ? "true" : "false";
      dot.dataset.mode = mode;
      ring.dataset.mode = mode;
      dot.dataset.pressed = isPressed ? "true" : "false";
      ring.dataset.pressed = isPressed ? "true" : "false";
    };

    const resolveMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return "default";
      if (target.closest(TEXT_SELECTOR)) return "text";
      if (target.closest(INTERACTIVE_SELECTOR)) return "pointer";
      const card = target.closest(".theme-card");
      if (card && !card.closest('[role="dialog"] > .theme-card')) {
        return "card";
      }
      return "default";
    };

    const handleMouseMove = (e: MouseEvent) => {
      const target = e.target;
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        ringX = mouseX;
        ringY = mouseY;
        isVisible = true;
      }

      isOverIframe = target instanceof Element && Boolean(target.closest("iframe"));
      mode = resolveMode(target);

      // Update cursor-reactive spotlight coordinates on hovered .theme-card
      const card =
        target instanceof Element ? target.closest<HTMLElement>(".theme-card") : null;
      if (card && !card.matches('[role="dialog"] > .theme-card')) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
        if (activeCard && activeCard !== card) {
          activeCard.removeAttribute("data-cursor-hover");
        }
        card.setAttribute("data-cursor-hover", "true");
        activeCard = card;
      } else if (activeCard) {
        activeCard.removeAttribute("data-cursor-hover");
        activeCard = null;
      }

      updateClasses();
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (isOverIframe || !isVisible) return;
      isPressed = true;
      updateClasses();

      // Spawn subtle click ripple ring
      const ripple = document.createElement("span");
      ripple.className = "custom-cursor-ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      rippleLayer.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    };

    const handleMouseUp = () => {
      isPressed = false;
      updateClasses();
    };

    const handleMouseLeave = () => {
      isVisible = false;
      isPressed = false;
      if (activeCard) {
        activeCard.removeAttribute("data-cursor-hover");
        activeCard = null;
      }
      updateClasses();
    };

    const handleWindowBlur = () => {
      handleMouseLeave();
    };

    const animate = () => {
      // Dot snaps crisply to actual pointer position
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      // Outer ring trails with smooth elastic easing
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("blur", handleWindowBlur);

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", handleWindowBlur);
      if (activeCard) {
        activeCard.removeAttribute("data-cursor-hover");
      }
      root.classList.remove("custom-cursor-active");
    };
  }, []);

  return (
    <>
      <div
        ref={rippleLayerRef}
        aria-hidden="true"
        className="custom-cursor-layer"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="custom-cursor-ring"
        data-visible="false"
        data-mode="default"
        data-pressed="false"
      >
        <span className="custom-cursor-ring-inner" />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="custom-cursor-dot"
        data-visible="false"
        data-mode="default"
        data-pressed="false"
      >
        <span className="custom-cursor-dot-inner" />
      </div>
    </>
  );
}
