/// <reference types="vite/client" />

// Raw-text imports (Vite): `import x from "./thing.md?raw"`.
declare module "*?raw" {
  const src: string;
  export default src;
}
