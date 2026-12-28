// Starts the recorded Dashi Drupal, then Nuxt: Druxt reads Drupal's schemas as
// it starts. A loading page answers on the site's port until Nuxt has something
// to show. With DRUXT_BASE_URL set, the site reads that Drupal and no recording
// starts.
import { start } from '@druxt/example-tools/start'

// The recording: Drupal CMS's Dashi site, a food magazine, with its
// Canvas pages, recipes and articles.
await start({ preset: 'dashi' })
