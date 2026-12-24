// Starts the mock's Dashi preset, waits for it to answer, then starts the
// Nuxt dev server: Druxt reads Drupal's schemas as it starts. Stops both when
// either exits. With DRUXT_BASE_URL set, the site reads that Drupal and no
// mock starts. A loading page answers on the site's port until Nuxt has
// something to show. The work is in start.mjs, where tests can reach it.
import { main } from './start.mjs'

await main(process.argv.slice(2))
