/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Contact form endpoint. See README. */
  readonly VITE_CONTACT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
