import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';

/** The floating phone button can be dragged out of the way; the spot is remembered on this device. */

export interface Spot { right: number; bottom: number }

const KEY = 'phone-fab-pos';
const EDGE = 8;
const TOP = 64; // stays clear of the top bar and the phone's status bar
const SLOP = 6; // less movement than this is a normal click

export function clampSpot(p: Spot, size: { w: number; h: number }, view: { w: number; h: number }): Spot {
  const fit = (v: number, max: number) => Math.round(Math.min(Math.max(v, EDGE), Math.max(EDGE, max)));
  return { right: fit(p.right, view.w - size.w - EDGE), bottom: fit(p.bottom, view.h - size.h - TOP) };
}

function load(): Spot | null {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return p && Number.isFinite(p.right) && Number.isFinite(p.bottom) ? { right: p.right, bottom: p.bottom } : null;
  } catch {
    return null;
  }
}

const viewport = () => ({ w: document.documentElement.clientWidth, h: window.innerHeight });

/** `docked`: while the dialer or a call popup is open the button waits in its corner, so it covers neither. */
export function useDrag(onClick: () => void, docked: boolean) {
  const [spot, setSpot] = useState<Spot | null>(load);
  const [, redraw] = useState(0);
  const drag = useRef<{ id: number; x: number; y: number; from: Spot; moved: boolean; to?: Spot } | null>(null);
  const moved = useRef(false);
  useEffect(() => {
    const on = () => redraw((n) => n + 1);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  const size = { w: 54, h: 54 };
  const shown = spot && !docked ? clampSpot(spot, size, viewport()) : null;
  const end = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.moved || !d.to) return;
    moved.current = true;
    // the click that follows a drag must not open the phone; forget it if none comes (touch)
    setTimeout(() => { moved.current = false; }, 50);
    try {
      localStorage.setItem(KEY, JSON.stringify(d.to));
    } catch {
      /* private mode: the spot lasts until reload */
    }
  };
  return {
    style: shown ? { right: shown.right, bottom: shown.bottom } : undefined,
    onPointerDown: (e: ReactPointerEvent<HTMLButtonElement>) => {
      if (e.button !== 0 || docked) return;
      const r = e.currentTarget.getBoundingClientRect();
      const v = viewport();
      moved.current = false;
      drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, from: { right: v.w - r.right, bottom: v.h - r.bottom }, moved: false };
      e.currentTarget.setPointerCapture?.(e.pointerId);
    },
    onPointerMove: (e: ReactPointerEvent<HTMLButtonElement>) => {
      const d = drag.current;
      if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (!d.moved && Math.hypot(dx, dy) < SLOP) return;
      d.moved = true;
      const r = e.currentTarget.getBoundingClientRect();
      d.to = clampSpot({ right: d.from.right - dx, bottom: d.from.bottom - dy }, { w: r.width, h: r.height }, viewport());
      setSpot(d.to);
    },
    onPointerUp: end,
    onPointerCancel: end,
    onClick: () => {
      if (moved.current) { moved.current = false; return; }
      onClick();
    },
  };
}
