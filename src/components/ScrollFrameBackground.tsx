"use client";

import { useEffect, useRef, useState } from "react";

const TOTAL_FRAMES = 300;
const FRAME_DIR = "/ezgif-7bc0e63714bc6474-jpg";

function padded(n: number) {
  return String(n).padStart(3, "0");
}

export default function ScrollFrameBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(Array(TOTAL_FRAMES).fill(null));
  const currentRef = useRef(0);
  const targetRef  = useRef(0);
  const rafRef     = useRef<number>(0);
  const [ready, setReady] = useState(false);

  /* ── Preload all frames ─────────────────────────────────────────── */
  useEffect(() => {
    let firstLoaded = false;
    let alive = true;
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = `${FRAME_DIR}/ezgif-frame-${padded(i + 1)}.jpg`;
      img.onload = () => {
        if (!alive) return;
        imagesRef.current[i] = img;
        if (!firstLoaded) { firstLoaded = true; setReady(true); }
      };
    }
    return () => { alive = false; };
  }, []);

  /* ── Full-page scroll → target frame ───────────────────────────── */
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      targetRef.current = (max > 0 ? window.scrollY / max : 0) * (TOTAL_FRAMES - 1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── RAF render loop (clean — no canvas painting patches) ──────── */
  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const setSize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener("resize", setSize);

    const draw = (idx: number) => {
      const img = imagesRef.current[idx];
      if (!img) return;
      const cw = canvas.width, ch = canvas.height;
      const iw = img.naturalWidth || 1, ih = img.naturalHeight || 1;
      const scale = Math.max(cw / iw, ch / ih);
      ctx.drawImage(img, (cw - iw * scale) / 2, (ch - ih * scale) / 2, iw * scale, ih * scale);
    };

    const tick = () => {
      const diff = targetRef.current - currentRef.current;
      currentRef.current += diff * 0.18;
      if (Math.abs(diff) < 0.05) currentRef.current = targetRef.current;
      draw(Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(currentRef.current))));
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", setSize);
    };
  }, [ready]);

  return (
    <>
      {/* ── Fixed canvas — scroll-driven background ── */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed", inset: 0, zIndex: 0,
          width: "100vw", height: "100vh",
          opacity: ready ? 1 : 0,
          transition: "opacity 0.7s ease",
          display: "block",
        }}
      />

      {/* ── Left-to-right dark gradient — text readability ── */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none",
        background: "linear-gradient(to right, rgba(3,7,18,0.90) 0%, rgba(3,7,18,0.55) 50%, rgba(3,7,18,0.10) 100%)",
      }} />

      {/* ── Edge vignette — top/bottom atmospheric fade ── */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none",
        background: "radial-gradient(ellipse at center, transparent 30%, rgba(3,7,18,0.65) 100%)",
      }} />

      {/*
        ── Watermark cover: 4-layer cinematic corner system ────────────
        Layer 0: solid dark corner to opaquely block the watermark pixel
        Layer 1: wide atmospheric pink atmospheric bleed
        Layer 2: focused hot-spot over the sparkle
        Layer 3: ultra-bright tight cap — makes the sparkle invisible
      */}
      {/* Layer 0: solid dark base — completely covers the exact sparkle pixel */}
      <div style={{
        position: "fixed", bottom: 0, right: 0,
        width: "14vw", height: "16vh",
        zIndex: 2, pointerEvents: "none",
        background: "radial-gradient(ellipse at bottom right, rgba(8,2,12,1.00) 0%, rgba(8,2,12,0.97) 40%, transparent 100%)",
      }} />
      {/* Layer 1: wide atmospheric pink bleed */}
      <div style={{
        position: "fixed", bottom: 0, right: 0,
        width: "48vw", height: "52vh",
        zIndex: 2, pointerEvents: "none",
        background: "radial-gradient(ellipse at bottom right, rgba(160,20,70,0.72) 0%, rgba(90,8,38,0.42) 35%, transparent 70%)",
        animation: "wmPulse 5s ease-in-out infinite",
        transformOrigin: "bottom right",
      }} />
      {/* Layer 2: focused hot-spot directly over the watermark sparkle */}
      <div style={{
        position: "fixed", bottom: 0, right: 0,
        width: "26vw", height: "28vh",
        zIndex: 2, pointerEvents: "none",
        background: "radial-gradient(ellipse at bottom right, rgba(220,40,100,0.95) 0%, rgba(150,20,65,0.70) 35%, transparent 72%)",
        animation: "wmPulse 3.5s ease-in-out infinite reverse",
        transformOrigin: "bottom right",
      }} />
      {/* Layer 3: ultra-bright tight cap — final kill shot on the sparkle */}
      <div style={{
        position: "fixed", bottom: 0, right: 0,
        width: "10vw", height: "12vh",
        zIndex: 2, pointerEvents: "none",
        background: "radial-gradient(ellipse at bottom right, rgba(240,50,110,1.00) 0%, rgba(180,25,75,0.85) 45%, transparent 80%)",
        mixBlendMode: "normal",
      }} />


    </>
  );
}
