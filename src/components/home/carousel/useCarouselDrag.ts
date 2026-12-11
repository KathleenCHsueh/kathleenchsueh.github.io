import { useRef, useState } from "react";
import type React from "react";

const DRAG_THRESHOLD = 6;
const SNAP_FRACTION = 0.15;

type DragState = {
  pointerId: number;
  startX: number;
  startY: number;
  from: number;
  active: boolean;
};

const snapTarget = (position: number, from: number) => {
  const moved = position - from;
  const nearest = Math.round(position);
  if (nearest === from && Math.abs(moved) > SNAP_FRACTION) {
    return from + Math.sign(moved);
  }
  return nearest;
};

export const useCarouselDrag = (dragStep: number) => {
  const [position, setPosition] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<DragState | null>(null);
  const suppressClick = useRef(false);

  const go = (delta: number) => setPosition((p) => Math.round(p) + delta);

  const endDrag = () => {
    const state = drag.current;
    drag.current = null;
    if (!state?.active) return;
    setDragging(false);
    setTimeout(() => {
      suppressClick.current = false;
    }, 0);
    setPosition((p) => snapTarget(p, state.from));
  };

  const handlers = {
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
      if (event.button !== 0) return;
      suppressClick.current = false;
      drag.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        from: Math.round(position),
        active: false,
      };
    },
    onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
      const state = drag.current;
      if (!state || state.pointerId !== event.pointerId) return;
      const dx = event.clientX - state.startX;
      const dy = event.clientY - state.startY;

      if (state.active) {
        setPosition(state.from - dx / dragStep);
        return;
      }
      if (Math.abs(dx) > DRAG_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
        state.active = true;
        suppressClick.current = true;
        setDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
      } else if (Math.abs(dy) > DRAG_THRESHOLD * 2) {
        drag.current = null;
      }
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onLostPointerCapture: (event: React.PointerEvent<HTMLElement>) => {
      if (event.target === event.currentTarget) endDrag();
    },
  };

  const preventClickAfterDrag = (event: React.MouseEvent) => {
    if (suppressClick.current) event.preventDefault();
  };

  return { position, dragging, go, handlers, preventClickAfterDrag };
};
