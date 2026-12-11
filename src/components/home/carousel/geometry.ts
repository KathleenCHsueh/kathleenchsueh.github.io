import type { CSSProperties } from "react";

export type CarouselGeometry = {
  size: number;
  height: number;
  axis: "x" | "y";
  step: number;
  dragStep: number;
  side: { scale: number; insetX: number; insetY: number };
  band: CSSProperties;
};

const DESKTOP_MIN_WIDTH = 1024;
const FALLBACK_WIDTH = 375;

const sideTransform = (size: number, width: number, height: number) => {
  const scale = Math.max(width, height) / size;
  return {
    scale,
    insetX: (size - width / scale) / 2,
    insetY: (size - height / scale) / 2,
  };
};

const desktopGeometry = (width: number): CarouselGeometry => {
  const size = 550;
  const gap = 61;
  const sideWidth = Math.max(0, (width - size) / 2 - gap);
  const sideHeight = 481;
  const step = size / 2 + gap + sideWidth / 2;
  return {
    size,
    height: size,
    axis: "x",
    step,
    dragStep: step,
    side: sideTransform(size, sideWidth, sideHeight),
    band: {
      left: 0,
      right: 0,
      top: (size - sideHeight) / 2,
      height: sideHeight,
    },
  };
};

const mobileGeometry = (width: number): CarouselGeometry => {
  const size = width;
  const bandWidth = Math.round(width * 0.76);
  const bandHeight = 164;
  const gap = 24;
  const sideWidth = bandWidth - 42;
  const sideHeight = bandHeight - gap;
  return {
    size,
    height: size + bandHeight * 2,
    axis: "y",
    step: size / 2 + gap + sideHeight / 2,
    dragStep: width * 0.6,
    side: sideTransform(size, sideWidth, sideHeight),
    band: {
      top: 0,
      bottom: 0,
      left: (width - bandWidth) / 2,
      width: bandWidth,
    },
  };
};

export const getGeometry = (width: number): CarouselGeometry => {
  const measured = width || FALLBACK_WIDTH;
  return measured >= DESKTOP_MIN_WIDTH
    ? desktopGeometry(measured)
    : mobileGeometry(measured);
};

export const slotStyle = (
  offset: number,
  geometry: CarouselGeometry,
): CSSProperties => {
  const distance = Math.abs(offset);
  const progress = Math.min(distance, 1);
  const travel =
    distance <= 1
      ? geometry.step * distance
      : geometry.step + (distance - 1) * geometry.step * 1.2;
  const shift = Math.sign(offset) * travel;
  const [x, y] = geometry.axis === "x" ? [shift, 0] : [0, shift];
  const scale = 1 + (geometry.side.scale - 1) * progress;
  const insetX = geometry.side.insetX * progress;
  const insetY = geometry.side.insetY * progress;

  return {
    width: geometry.size,
    height: geometry.size,
    transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`,
    clipPath: `inset(${insetY}px ${insetX}px)`,
    opacity: distance <= 1 ? 1 : Math.max(0, 1 - (distance - 1) * 2),
    zIndex: Math.round(10 - distance * 3),
  };
};
