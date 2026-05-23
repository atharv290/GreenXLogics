// vite-env.d.ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_MAPS_API_KEY: "AIzaSyCuZk0I9dpovii-d-P_CSoVfFcY068BCxE";
  // add other VITE_ env vars here
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
