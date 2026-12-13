/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface Window {
  dataLayer: unknown[];
}

// Virtual modules provided by @vite-pwa/astro (v2 no longer ships their types).
declare module "virtual:pwa-info" {
  export const pwaInfo:
    { webManifest: { href: string; linkTag: string } } | undefined;
}

declare module "virtual:pwa-register" {
  export function registerSW(options?: {
    immediate?: boolean;
    onNeedRefresh?: () => void;
    onOfflineReady?: () => void;
  }): (reloadPage?: boolean) => Promise<void>;
}
