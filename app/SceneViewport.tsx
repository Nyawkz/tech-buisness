"use client";

import { ReactNode, useRef, useState } from "react";
import { Maximize2, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";

type Point = { x: number; y: number };
type SceneViewportProps = { children: ReactNode; className?: string; initialScale?: number };

export default function SceneViewport({ children, className = "", initialScale = 1 }: SceneViewportProps) {
  const [camera, setCamera] = useState({ x: 0, y: 0, scale: initialScale });
  const pointers = useRef(new Map<number, Point>());
  const last = useRef<{ center: Point; distance: number } | null>(null);
  const reset = () => setCamera({ x: 0, y: 0, scale: initialScale });
  const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
  const center = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

  function pointerDown(e: React.PointerEvent<HTMLDivElement>) {
    // Захватываем указатель на исходном элементе, а не на внешнем viewport.
    // Иначе click может быть перенаправлен на контейнер и вложенные кнопки не сработают.
    const target = e.target as Element & { setPointerCapture?: (pointerId: number) => void };
    target.setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 3) {
      reset();
      last.current = null;
      return;
    }
    const pts = [...pointers.current.values()];
    last.current = pts.length === 2 ? { center: center(pts[0], pts[1]), distance: distance(pts[0], pts[1]) } : { center: pts[0], distance: 0 };
  }
  function pointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = [...pointers.current.values()];
    if (pts.length === 1 && last.current) {
      const next = pts[0];
      const prev = last.current.center;
      setCamera(c => ({ ...c, x: c.x + next.x - prev.x, y: c.y + next.y - prev.y }));
      last.current = { center: next, distance: 0 };
    } else if (pts.length === 2 && last.current) {
      const nextCenter = center(pts[0], pts[1]);
      const nextDistance = distance(pts[0], pts[1]);
      const ratio = last.current.distance > 0 ? nextDistance / last.current.distance : 1;
      setCamera(c => ({ x: c.x + nextCenter.x - last.current!.center.x, y: c.y + nextCenter.y - last.current!.center.y, scale: Math.max(0.45, Math.min(2.8, c.scale * ratio)) }));
      last.current = { center: nextCenter, distance: nextDistance };
    }
  }
  function pointerUp(e: React.PointerEvent<HTMLDivElement>) {
    pointers.current.delete(e.pointerId);
    const pts = [...pointers.current.values()];
    last.current = pts.length ? { center: pts.length === 2 ? center(pts[0], pts[1]) : pts[0], distance: pts.length === 2 ? distance(pts[0], pts[1]) : 0 } : null;
  }

  return <section className={`scene-viewport ${className}`} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp}>
    <div className="scene-viewport-toolbar">
      <button type="button" aria-label="Уменьшить" onClick={() => setCamera(c => ({ ...c, scale: Math.max(.45, c.scale / 1.2) }))}><ZoomOut size={15}/></button>
      <span>{Math.round(camera.scale * 100)}%</span>
      <button type="button" aria-label="Увеличить" onClick={() => setCamera(c => ({ ...c, scale: Math.min(2.8, c.scale * 1.2) }))}><ZoomIn size={15}/></button>
      <button type="button" aria-label="Сбросить камеру" onClick={reset}><RotateCcw size={15}/></button>
      <span className="scene-gesture-hint">1 палец — движение · 2 — масштаб · 3 — сброс</span>
    </div>
    <div className="scene-viewport-world" style={{ transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.scale})` }}>{children}</div>
  </section>;
}
