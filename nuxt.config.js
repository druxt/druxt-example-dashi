import { readFileSync } from 'fs'
import { resolve } from 'path'

// The Drupal the site reads. `npm run dev` sets DRUXT_BASE_URL to the mock it
// starts, or leaves the one it was given, which names a real Drupal. The
// browser asks this site's own origin, proxied below, for everything it reads
// from Drupal. The address itself is in the pages' HTML, in the canonical link
// among others, so do not name one that has to stay private.
const backend = (process.env.DRUXT_BASE_URL || 'http://127.0.0.1:3005').replace(/\/+$/, '')

// The Druxt logo, for the screen Nuxt shows while it builds.
const logo = readFileSync(resolve(__dirname, 'static/druxt.svg'))

// No pages/ directory: druxt-router's catch-all route renders every path. A
// path that Drupal resolves to a Canvas page renders through
// @druxt-contrib/canvas, and each of the page's components through the
// wrapper of its name in components/druxt/canvas/.
export default {
  target: 'server',
  telemetry: false,
  head: {
    htmlAttrs: { lang: 'en' },
    title: 'Dashi',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    ],
  },
  // Tailwind's reset, the site's own few classes, then the utilities Tailwind
  // found in the site's components.
  css: ['~/assets/css/tailwind.css'],
  build: {
    // Nuxt's loading screen, with the Druxt logo and its colours.
    loadingScreen: {
      image: `data:image/svg+xml;base64,${logo.toString('base64')}`,
      colors: { client: '#108775', modern: '#108775', server: '#3498DB' },
    },
    // Tailwind is a PostCSS plugin. Nuxt 2.18 builds its styles with
    // PostCSS 8, which is the one Tailwind 3 needs, so the plugin is all there
    // is to add. tailwind.config.js has the colours, the fonts and the files
    // Tailwind reads for class names.
    postcss: {
      postcssOptions: {
        plugins: { tailwindcss: resolve(__dirname, 'tailwind.config.js') },
      },
    },
  },
  // druxt-site brings Druxt's router, entities, menus, views and blocks.
  // @druxt-contrib/canvas renders a Canvas page's components.
  modules: ['druxt-site', '@druxt-contrib/canvas', '~/demo/module', '~/scripts/badge'],
  // Demo mode: the "Try this demo" card in the corner of the site, with things
  // to change. Set it to false for the site alone. DEMO.md has the same steps.
  demo: true,
  druxt: {
    baseUrl: backend,
    // JSON:API and the Decoupled Router through this site's own origin, so the
    // same setup works in StackBlitz, where the preview can't reach another
    // port. Druxt Site proxies Drupal's files the same way.
    proxy: { api: true },
  },
}
