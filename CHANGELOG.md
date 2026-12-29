# Changelog

Changes to this example are recorded here. The format is
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- The example: Drupal CMS's Dashi site, a food magazine, on Druxt 0.26.0 and
  Nuxt 2, from decoupled-drupal-mock's Dashi preset, 1.0.0-alpha.7, with no
  Drupal site. Its scripts, guide, tools and pipeline are the ones the Druxt
  examples share.
- A wrapper component for each of Dashi's six Canvas components the recorded
  pages use, and for the four code components on the "Frontend components"
  page, rendered through `@druxt-contrib/canvas` 0.1.0.
- Wrappers for what Canvas's blocks hand to Druxt: the breadcrumb, the seven
  views on the pages and the search view with its search box.
- Wrappers for a recipe and an article, as a card in a list and as a page of
  their own, drawn from the node's fields.
- Tailwind CSS 3.4 for the styles, as a PostCSS plugin. The site uses system
  fonts and loads none.
- A layout with the main menu, through Druxt Menu, and a "Page not found"
  page.
- `DRUXT_BASE_URL`, which names a real Drupal for `npm run dev` and
  `npm run build` to read. No mock starts when it is set. `DRUXT_MOCK_PORT`
  moves the mock.
- `example.json`, the manifest the list of Druxt examples reads.
- A smoke spec, `test/smoke.spec.mjs`, run by Playwright from a package of its
  own in `test/`: the seven Canvas pages, a recipe, an article, the main menu,
  the search box and the "Page not found" page, by headings, links, visible
  text and where the layout components put them.
- Four things to try, in `DEMO.md` and in the site.
- The bar that the Druxt examples share, from `@druxt/example-tools`. "Try it"
  has the four changes. "Components" names each part of a page, and shows the
  code of the file that drew it. The notes explain a Canvas page, a view, a
  recipe and an article, and show what Drupal answered. The name in the bar
  goes to the other Druxt examples. The package also has the scripts that
  start the site.
- A licence for the Canvas wrappers of Dashi's components and the class
  tables they share, GPL-2.0-or-later. The screenshots are under it too, as
  they show the template's photos. The rest of the example is MIT.

### Fixed

- A button, card or heading that links to a file in Drupal opens the file. It
  went to "Page not found" before.
- A view's wrapper no longer writes the view's data as attributes of its HTML.
