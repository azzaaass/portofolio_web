import { useCallback, useEffect, useRef, useState } from "react";
import { FiZoomIn, FiZoomOut, FiMinimize2 } from "react-icons/fi";

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const BUTTON_STEP = 0.5;
const WHEEL_FACTOR = 1.15;
const DOUBLE_TAP_SCALE = 2.5;
const DOUBLE_TAP_MS = 300;

const clampScale = (s) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, s));

/**
 * Gambar yang bisa di-zoom & digeser.
 * - Scroll mouse / pinch 2 jari: zoom
 * - Double click / double tap: zoom cepat (toggle)
 * - Drag saat ter-zoom: geser gambar
 * - Keyboard: + / - / 0
 */
export default function ZoomableImage({ src, alt }) {
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const pointers = useRef(new Map());
  const gesture = useRef(null);
  const lastTap = useRef(0);

  // Batasi geseran agar gambar tidak keluar dari bingkai
  const clampPos = useCallback((x, y, scale) => {
    const img = imgRef.current;
    if (!img) return { x, y };
    const maxX = (img.offsetWidth * (scale - 1)) / 2;
    const maxY = (img.offsetHeight * (scale - 1)) / 2;
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  }, []);

  const zoom = useCallback(
    (getScale) => {
      setView((v) => {
        const scale = clampScale(getScale(v.scale));
        return { scale, ...clampPos(v.x, v.y, scale) };
      });
    },
    [clampPos]
  );

  // Scroll mouse (listener non-passive agar bisa preventDefault)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      e.preventDefault();
      zoom((s) => (e.deltaY < 0 ? s * WHEEL_FACTOR : s / WHEEL_FACTOR));
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [zoom]);

  // Keyboard: + / - / 0
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "+" || e.key === "=") zoom((s) => s + BUTTON_STEP);
      if (e.key === "-") zoom((s) => s - BUTTON_STEP);
      if (e.key === "0") zoom(() => 1);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [zoom]);

  const distance = () => {
    const [a, b] = [...pointers.current.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  const startPan = (clientX, clientY) => {
    gesture.current = {
      type: "pan",
      startX: clientX,
      startY: clientY,
      originX: view.x,
      originY: view.y,
      moved: false,
    };
  };

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2) {
      gesture.current = {
        type: "pinch",
        startDist: distance(),
        startScale: view.scale,
      };
    } else if (pointers.current.size === 1) {
      startPan(e.clientX, e.clientY);
    }

    setDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const g = gesture.current;
    if (!g) return;

    if (g.type === "pinch" && pointers.current.size >= 2) {
      const ratio = distance() / g.startDist;
      zoom(() => g.startScale * ratio);
      return;
    }

    if (g.type === "pan") {
      const dx = e.clientX - g.startX;
      const dy = e.clientY - g.startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) g.moved = true;
      if (view.scale <= 1) return;

      setView((v) => ({
        ...v,
        ...clampPos(g.originX + dx, g.originY + dy, v.scale),
      }));
    }
  };

  const handlePointerUp = (e) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.delete(e.pointerId);

    const g = gesture.current;

    // Satu jari tersisa setelah pinch → lanjut geser
    if (pointers.current.size === 1) {
      const [p] = pointers.current.values();
      startPan(p.x, p.y);
      return;
    }

    if (pointers.current.size > 0) return;

    setDragging(false);
    gesture.current = null;

    // Deteksi double click / double tap (tanpa geser)
    if (e.type === "pointerup" && g?.type === "pan" && !g.moved) {
      const now = Date.now();
      if (now - lastTap.current < DOUBLE_TAP_MS) {
        zoom((s) => (s > 1 ? 1 : DOUBLE_TAP_SCALE));
        lastTap.current = 0;
      } else {
        lastTap.current = now;
      }
    }
  };

  const zoomed = view.scale > 1;
  const percent = Math.round(view.scale * 100);

  const controlButton =
    "w-9 h-9 rounded-full flex items-center justify-center text-white hover:bg-white/15 transition disabled:opacity-30 disabled:hover:bg-transparent";

  return (
    <div>
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`
          flex
          justify-center
          overflow-hidden
          rounded-2xl
          touch-none
          select-none
          ${zoomed ? (dragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"}
        `}
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          draggable={false}
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
            transition: dragging ? "none" : "transform 0.2s ease-out",
          }}
          className="max-w-full max-h-[75vh] object-contain rounded-2xl"
        />
      </div>

      <div className="mt-4 flex items-center justify-center gap-1">
        <div className="flex items-center gap-1 bg-white/10 backdrop-blur rounded-full px-1.5 py-1">
          <button
            type="button"
            onClick={() => zoom((s) => s - BUTTON_STEP)}
            disabled={view.scale <= MIN_SCALE}
            className={controlButton}
            aria-label="Zoom out"
          >
            <FiZoomOut size={18} />
          </button>

          <span className="w-14 text-center font-mono text-xs text-white/80">
            {percent}%
          </span>

          <button
            type="button"
            onClick={() => zoom((s) => s + BUTTON_STEP)}
            disabled={view.scale >= MAX_SCALE}
            className={controlButton}
            aria-label="Zoom in"
          >
            <FiZoomIn size={18} />
          </button>

          <button
            type="button"
            onClick={() => zoom(() => 1)}
            disabled={!zoomed}
            className={controlButton}
            aria-label="Reset zoom"
          >
            <FiMinimize2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
