// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  image: {
    service: {
      config: {
        jpeg: { mozjpeg: true },
        webp: { effort: 6 },
        avif: { effort: 4 },
      },
    },
  },
  // Self-hosted at build time: no render-blocking Google Fonts request, no visitor data sent to Google.
  fonts: [
    {
      name: 'Nunito Sans',
      cssVariable: '--font-nunito-sans',
      provider: fontProviders.fontsource(),
      weights: [400, 600, 700, 800],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      name: 'Figtree',
      cssVariable: '--font-figtree',
      provider: fontProviders.fontsource(),
      weights: [400, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
