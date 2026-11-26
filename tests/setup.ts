import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

afterEach(() => cleanup());

const drawingCalls: string[] = [];
const context = {
  createLinearGradient: () => ({ addColorStop: () => undefined }),
  createRadialGradient: () => ({ addColorStop: () => undefined }),
  fillRect: () => undefined,
  strokeRect: () => undefined,
  beginPath: () => undefined,
  moveTo: () => undefined,
  lineTo: () => undefined,
  stroke: () => undefined,
  save: () => undefined,
  restore: () => undefined,
  translate: () => undefined,
  arc: () => undefined,
  fill: () => undefined,
  measureText: (text: string) => ({ width: text.length * 10 }),
  fillText: (text: string) => drawingCalls.push(text),
};

Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
  configurable: true,
  value: vi.fn((kind: string) => kind === "2d" ? context : null),
});
Object.defineProperty(HTMLCanvasElement.prototype, "toBlob", {
  configurable: true,
  value: vi.fn((callback: BlobCallback) => callback(new Blob(["concept"], { type: "image/png" }))),
});
Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
  configurable: true,
  value: vi.fn(function (this: HTMLDialogElement) { this.setAttribute("open", ""); }),
});
Object.defineProperty(HTMLDialogElement.prototype, "close", {
  configurable: true,
  value: vi.fn(function (this: HTMLDialogElement) { this.removeAttribute("open"); }),
});
Object.defineProperty(URL, "createObjectURL", { configurable: true, value: vi.fn(() => "blob:zappd-card") });
Object.defineProperty(URL, "revokeObjectURL", { configurable: true, value: vi.fn() });
Object.defineProperty(window, "matchMedia", {
  configurable: true,
  value: vi.fn(() => ({ matches: false, addListener: vi.fn(), removeListener: vi.fn(), addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn() })),
});

Object.assign(globalThis, { __cardDrawingCalls: drawingCalls });
