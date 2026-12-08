// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  adapter: cloudflare(),
  vite: {
    server: {
      allowedHosts: ['4321-ijkqgucfn5hs82mpmad68-593b986a.sg1.manus.computer']
    }
  }
});
