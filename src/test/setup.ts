import "@testing-library/jest-dom/vitest";

// React Flow measures its canvas, which jsdom does not implement.
window.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// Newer browsers return a promise here, so effects must not pass it back to React.
Object.defineProperty(window, "scrollTo", {
  writable: true,
  value: () => Promise.resolve(),
});

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});
