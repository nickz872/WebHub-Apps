"use client";

// The Atelier's blank canvas. Draw with a finger, pen or mouse.
//
// Nothing is saved unless the visitor presses "Save drawing", which downloads
// a picture to their own device. The drawing is gone when they leave the room.

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

const PAPER = "#0b0d1d"; // the canvas colour (our "night" surface)
const colours = ["#f7f8ff", "#4ee9ff", "#aa80ff", "#f28bfa", "#ffb86b", "#7dffb0"];
const sizes = [
  { label: "Fine", width: 3 },
  { label: "Medium", width: 8 },
  { label: "Broad", width: 18 },
];

export type DrawingCanvasHandle = {
  /** A small JPEG of the drawing for NickBot to look at, or null if the canvas is empty. */
  snapshot: () => string | null;
};

export const DrawingCanvas = forwardRef<DrawingCanvasHandle>(function DrawingCanvas(_props, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [colour, setColour] = useState(colours[0]);
  const [width, setWidth] = useState(sizes[1].width);
  const [erasing, setErasing] = useState(false);
  const [empty, setEmpty] = useState(true);
  const drawing = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  // Size the canvas to its box (sharp on high-resolution screens), keeping what's drawn.
  useEffect(() => {
    const canvas = canvasRef.current!;
    function fit() {
      // A hidden canvas (the Story page tab is open) has no size: keep the drawing as it is.
      if (!canvas.clientWidth || !canvas.clientHeight) return;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      const keep = document.createElement("canvas");
      keep.width = canvas.width;
      keep.height = canvas.height;
      if (canvas.width) keep.getContext("2d")!.drawImage(canvas, 0, 0);

      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      const context = canvas.getContext("2d")!;
      context.fillStyle = PAPER;
      context.fillRect(0, 0, canvas.width, canvas.height);
      if (keep.width) context.drawImage(keep, 0, 0, canvas.width, canvas.height);
    }
    fit();
    const watcher = new ResizeObserver(fit);
    watcher.observe(canvas);
    return () => watcher.disconnect();
  }, []);

  // Where the pointer is, in canvas pixels.
  function point(event: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current!;
    const box = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - box.left) / box.width) * canvas.width,
      y: ((event.clientY - box.top) / box.height) * canvas.height,
    };
  }

  function start(event: React.PointerEvent<HTMLCanvasElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current = true;
    last.current = point(event);
    move(event); // a tap leaves a dot
  }

  function move(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const canvas = canvasRef.current!;
    const context = canvas.getContext("2d")!;
    const scale = canvas.width / canvas.clientWidth;
    const next = point(event);
    context.strokeStyle = erasing ? PAPER : colour;
    context.lineWidth = (erasing ? width * 2 : width) * scale;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    context.moveTo(last.current.x, last.current.y);
    context.lineTo(next.x + 0.01, next.y);
    context.stroke();
    last.current = next;
    if (!erasing) setEmpty(false);
  }

  function stop() {
    drawing.current = false;
  }

  function clear() {
    const canvas = canvasRef.current!;
    const context = canvas.getContext("2d")!;
    context.fillStyle = PAPER;
    context.fillRect(0, 0, canvas.width, canvas.height);
    setEmpty(true);
  }

  function save() {
    const link = document.createElement("a");
    link.download = "atelier-drawing.png";
    link.href = canvasRef.current!.toDataURL("image/png");
    link.click();
  }

  useImperativeHandle(ref, () => ({
    snapshot() {
      if (empty) return null;
      const canvas = canvasRef.current!;
      // Shrink to at most 768 pixels wide so it travels quickly.
      const ratio = Math.min(1, 768 / canvas.width);
      const small = document.createElement("canvas");
      small.width = Math.round(canvas.width * ratio);
      small.height = Math.round(canvas.height * ratio);
      small.getContext("2d")!.drawImage(canvas, 0, 0, small.width, small.height);
      return small.toDataURL("image/jpeg", 0.8);
    },
  }));

  const pill = "rounded-full px-3.5 py-2 text-[13px] font-semibold transition";

  return (
    <div>
      <div role="group" aria-label="Drawing tools" className="mb-3 flex flex-wrap items-center gap-2">
        {colours.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              setColour(c);
              setErasing(false);
            }}
            aria-label={`Colour ${c}`}
            aria-pressed={!erasing && colour === c}
            style={{ background: c }}
            className={`h-8 w-8 rounded-full border-2 transition ${!erasing && colour === c ? "border-ink scale-110" : "border-transparent"}`}
          />
        ))}
        <span className="mx-1 h-6 w-px bg-line" aria-hidden="true" />
        {sizes.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setWidth(s.width)}
            aria-pressed={width === s.width}
            className={`${pill} ${width === s.width ? "bg-night-2 text-ink" : "text-mist hover:text-ink"}`}
          >
            {s.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setErasing(!erasing)}
          aria-pressed={erasing}
          className={`${pill} ${erasing ? "bg-night-2 text-ink" : "text-mist hover:text-ink"}`}
        >
          Eraser
        </button>
      </div>

      <canvas
        ref={canvasRef}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={stop}
        onPointerCancel={stop}
        role="img"
        aria-label={empty ? "A blank canvas" : "Your drawing"}
        className="block h-[min(62svh,560px)] min-h-[320px] w-full cursor-crosshair touch-none rounded-[22px] border border-line-soft"
      />

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={save} disabled={empty} className={`glass ${pill} hover:border-[#aaaaff] disabled:opacity-40`}>
          Save drawing
        </button>
        <button type="button" onClick={clear} disabled={empty} className={`${pill} text-mist hover:text-ink disabled:opacity-40`}>
          Clear the canvas
        </button>
        <p className="text-[13px] text-haze">Saving downloads a picture to your device. Nothing is kept here.</p>
      </div>
    </div>
  );
});
