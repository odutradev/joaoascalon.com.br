/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />
/// <reference types="vite-plugin-pwa/react" />
/// <reference types="vite-plugin-pwa/info" />

interface ImportMetaEnv {
    readonly VITE_CONTROL_ACCESS: string;
    readonly VITE_PRODUCTION: string;
    readonly VITE_BASEURL: string;
    readonly VITE_PIN_NORMAL: string;
    readonly VITE_PIN_ADMIN: string;
    readonly VITE_PIN_TITLE: string;
    readonly VITE_TITLE?: string;
}
  
interface ImportMeta {
    readonly env: ImportMetaEnv;
}