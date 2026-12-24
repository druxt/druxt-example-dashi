# Druxt example: Dashi

[![CI](https://github.com/druxt/druxt-example-dashi/actions/workflows/ci.yml/badge.svg?branch=1.0.x)](https://github.com/druxt/druxt-example-dashi/actions/workflows/ci.yml)
[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz_small.svg)](https://stackblitz.com/github/druxt/druxt-example-dashi/tree/1.0.x?file=DEMO.md)
[![Open in GitHub Codespaces](https://img.shields.io/badge/Open_in_GitHub_Codespaces-24292f?logo=github&logoColor=white)](https://codespaces.new/druxt/druxt-example-dashi?quickstart=1)
[![License: MIT and GPL-2.0-or-later](https://img.shields.io/badge/license-MIT%20and%20GPL--2.0--or--later-blue.svg)](#licence)

A [Druxt](https://druxtjs.org) site that renders [Drupal CMS](https://www.drupal.org/drupal-cms)'s Dashi site template, a food magazine, with no Drupal site. The backend is the Dashi preset of [decoupled-drupal-mock](https://github.com/Decipher/decoupled-drupal-mock): Drupal 11's JSON:API, Decoupled Router, menu and views responses, recorded from a Drupal CMS 2 install and served by the mock.

The front page, the lists of recipes and articles and the page about the magazine are [Drupal Canvas](https://www.drupal.org/project/canvas) pages. [`@druxt-contrib/canvas`](https://github.com/druxt-contrib/druxt-canvas) reads each page's components from JSON:API, and a wrapper component in this site draws each one. The recipes and articles themselves are Drupal nodes, which Druxt draws from their fields. The styles are [Tailwind CSS](https://tailwindcss.com) utilities.

## Try it in StackBlitz

[Open it in StackBlitz](https://stackblitz.com/github/druxt/druxt-example-dashi/tree/1.0.x?file=DEMO.md). The first start takes a couple of minutes: StackBlitz installs the packages, starts the mock and builds the site in your browser. It opens on [DEMO.md](DEMO.md), a short guide with four things to try, and the site shows the same steps on a "Try this demo" card in its corner.

## Try it in GitHub Codespaces

[Open it in GitHub Codespaces](https://codespaces.new/druxt/druxt-example-dashi?quickstart=1) for the same site in VS Code in your browser, with a full terminal. The codespace sets everything up and opens DEMO.md beside the running site. It runs on your own GitHub account's monthly Codespaces allowance. Following the link again reopens the same codespace.

## Run it locally

```sh
npm install
npm run dev
```

Open <http://localhost:3000>. The main menu has the recipes and the articles, and the footer links to the Canvas pages that Drupal's menu leaves out.

`npm run dev` starts the mock on port 3005, then Nuxt. Port 3000 shows a loading page until Nuxt is ready. The browser never calls the mock directly: Druxt proxies every Drupal request through the site's own origin, so the same setup works in StackBlitz, where the preview can't reach another port.

`DRUXT_MOCK_PORT` moves the mock to another port, and `npm run dev -- dev --port 4000` moves the site.

## Read a real Drupal

Set `DRUXT_BASE_URL` to a Drupal site's address and no mock starts:

```sh
DRUXT_BASE_URL=https://drupal.example.com npm run dev
```

`npm run build` reads the same variable. The Drupal site needs Canvas, the [Druxt module](https://www.drupal.org/project/druxt), JSON:API Views, JSON:API Menu Items and Dashi's components, which Drupal CMS with its Dashi site template mostly has. [Drupal setup](https://github.com/druxt-contrib/druxt-canvas/blob/0.x/docs/drupal-setup.md) in `@druxt-contrib/canvas` has the versions, the permissions and a patch Canvas needs before a build.

## How a Canvas page renders

Druxt Router resolves a path to a Canvas page. `@druxt-contrib/canvas` builds the page's components into a tree and renders each through a component named after its Canvas id. Dashi's heading is `sdc.dashi_theme.heading`, so it renders through `DruxtCanvasSdcDashiThemeHeading`, which Nuxt makes from the file's path: `components/druxt/canvas/sdc/dashi-theme/Heading.vue`. The values an editor gave the component arrive as props, and its Canvas slots as Vue slots.

A component with no wrapper is not an error. In development Druxt shows a "Missing default slot" box in its place, which lists the wrapper names it would accept. In a built site the component renders its slots, or an empty element when it has none. So a build that passes does not say a page has anything on it, and the smoke spec looks for the words the wrappers render and for where they put them.

Most of a Dashi page is not Dashi's own components. It is Drupal's blocks, placed in Canvas: a breadcrumb, and a view for each list. `@druxt-contrib/canvas` has a wrapper of its own for those, which hands the breadcrumb to Druxt Breadcrumb and each view to Druxt Views. Druxt Views draws a row as the node in the view mode the view names, and the wrappers in `components/druxt/view/` and `components/druxt/entity/` give those their looks.

| Canvas component                                     | Drawn by, under `components/`                                                             |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `sdc.dashi_theme.section`, `grid`, `group`           | `druxt/canvas/sdc/dashi-theme/Section.vue`, `Grid.vue`, `Group.vue`                       |
| `sdc.dashi_theme.heading`, `text`, `lead-text`       | `Heading.vue`, `Text.vue`, `LeadText.vue` in the same directory                           |
| `block.system_breadcrumb_block`                      | Druxt Breadcrumb, through `druxt/breadcrumb/Default.vue`                                  |
| `block.views_block.recipes-all`, `recipes-latest`    | Druxt Views, through `druxt/view/Recipes.vue`, with `druxt/entity/node/Card.vue` for rows |
| `block.views_block.articles-all`                     | `druxt/view/Articles.vue`, with the same card                                             |
| `block.views_block.featured_recipe-home`, `-recipes` | `druxt/view/FeaturedRecipe.vue`, with `druxt/entity/node/recipe/Hero.vue`                 |
| `block.views_block.promoted_items-block_1`           | `druxt/view/promoted-items/Block1.vue` and `Attachment1.vue`, with `node/Featured.vue`    |
| `block.views_block.about_image-hero`                 | `druxt/view/AboutImage.vue`, with `druxt/entity/media/Image.vue`                          |
| `block.views_block.search-search`                    | `druxt/view/Search.vue`, with `druxt/views-filter/SearchApiFulltext.vue` for its box      |
| `js.druxt_card`, `js.druxt_menu`, `js.druxt_view`    | `DruxtCanvasJsDruxtCard.vue`, `DruxtCanvasJsDruxtMenu.vue`, `DruxtCanvasJsDruxtView.vue`  |
| `js.druxt_entity`                                    | `DruxtCanvasJsDruxtEntity.vue`, with `druxt/entity/node/Teaser.vue`                       |

The four `js.*` wrappers are named in full at the top of `components/`. Nuxt 2 drops a folder's name from a component's name when the file's name already starts with a word of it, so `druxt/canvas/js/DruxtCard.vue` would not be `DruxtCanvasJsDruxtCard`.

A section can tell a view inside it how many columns its rows take, with its `views_columns` input. `Section.vue` provides that value, and `mixins/view.js` reads it for the view wrappers.

## Recipes and articles

A recipe's page and an article's page are nodes. In Drupal, Canvas draws them from content templates, which `@druxt-contrib/canvas` does not render, so `components/druxt/entity/node/recipe/Default.vue` and `node/article/Default.vue` draw them from the node's own fields. `mixins/node.js` asks JSON:API for the node's picture, terms and author in the same request, through the `druxt.query` setting Druxt Entity reads from a wrapper.

## Styles

Tailwind is a PostCSS plugin, added in `nuxt.config.js`. Nuxt 2.18 already builds its styles with PostCSS 8, so Tailwind 3 needs no other package. `tailwind.config.js` has the colours, the fonts and the files Tailwind reads. `assets/css/tailwind.css` has the few classes the site names itself. The site uses the reader's own system fonts.

Canvas sends some options as names. Dashi's heading sends a size such as `heading-responsive-4xl`, and a group sends a padding such as `lg`. Tailwind writes a class only when it reads the whole name in a file, so `utils/dashi.js` maps each option to its classes in full.

## What the mock does not have

- A search index. The search page is a Canvas page with Drupal's search view on it, and the mock answers that view "not found". The page shows the search box and the view's own text for no results.
- The rows of the "Recent pages" view on `/canvas-external`. Druxt Views shows the view's own empty text.
- Image styles. The mock serves each picture's original only, so the wrappers use the original.

The site also leaves some of Dashi out:

- The frame Dashi draws around a page. In Drupal the header and footer are a Canvas page variant, which `@druxt-contrib/canvas` does not render. JSON:API sends a variant's inputs as an editor saved them, before Drupal filters their HTML, so `layouts/default.vue` draws its own header and footer, with the main menu through Druxt Menu.
- Spanish. The preset has every page in English and Spanish, and this site reads the English.
- The lists on a recipe's or an article's page, such as related recipes. They belong to the content templates.

The site is read-only. The mock's control routes, for signing in and resetting writes in tests, are not turned on.

## What's in it

| Path                       | Purpose                                                                                                                                                                           |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `example.json`             | What this example is, for the list of Druxt examples: its renderer, its preset, the features it shows and the ones that need a real Drupal.                                       |
| `nuxt.config.js`           | Druxt pointed at the mock or at `DRUXT_BASE_URL`, the Canvas module and Tailwind.                                                                                                 |
| `components/druxt/canvas/` | A wrapper for each of Dashi's Canvas components.                                                                                                                                  |
| `components/druxt/`        | The other wrappers: views, the nodes and media in their rows, the breadcrumb, the search box and the list a menu sits in.                                                         |
| `components/dashi/`        | The card every list of recipes and articles shares.                                                                                                                               |
| `mixins/`                  | What the node wrappers share, and what the view wrappers share.                                                                                                                   |
| `layouts/`                 | The header with the main menu, the footer and the "Page not found" page.                                                                                                          |
| `tailwind.config.js`       | Tailwind's colours, fonts and the files it reads. `assets/css/tailwind.css` has the site's own classes.                                                                           |
| `utils/dashi.js`           | The class names for the options of Dashi's components.                                                                                                                            |
| `DEMO.md` and `demo/`      | The guide for a first visit. `demo/` is demo mode, a small Nuxt module that adds the "Try this demo" card, with its steps in `demo/steps.json`. Set `demo: false` to turn it off. |
| `scripts/dev.mjs`          | Starts the mock and Nuxt together, and stops both when either stops.                                                                                                              |
| `test/smoke.spec.mjs`      | The smoke spec: the site in a browser, by headings, links and visible text.                                                                                                       |

## Tests

The smoke spec is a package of its own in `test/`, so the site's install has no browser tools in it:

```sh
npm run test:smoke:install
npx --prefix test playwright install chromium
npm run test:smoke
```

It starts the site on the mock, or tests one already running when `SMOKE_BASE_URL` names it. `npm test` runs the unit tests for the scripts, which need the tools below.

## Versions

This branch, `1.0.x`, follows the Druxt 1.0.x line on Nuxt 2. On Node 17 and later, Nuxt 2's webpack 4 needs Node's legacy OpenSSL provider, which `scripts/start.mjs` turns on. Tailwind is held at 3.4, which runs as a plugin of the PostCSS that Nuxt 2 has.

## Contributing

The lint and test tools are a separate package in `tools/`, so StackBlitz doesn't install them and the site starts faster. Run `npm run tools:install` to get them and the git hooks, then `npm test` and `npm run lint`. [CONTRIBUTING.md](CONTRIBUTING.md) has the rest.

## Licence

The example is MIT licensed, as [LICENSE](LICENSE) says, with the exceptions below.

The Canvas wrappers in [`components/druxt/canvas/sdc/dashi-theme/`](components/druxt/canvas/sdc/dashi-theme/) and the class tables they share in `utils/dashi.js` follow the Dashi theme's own component definitions for the options each component takes and what each one means. Dashi is a Drupal theme under the GPL, so those files are GPL-2.0-or-later, and the [LICENSE](components/druxt/canvas/sdc/dashi-theme/LICENSE) in that directory is theirs.

The screenshots `docs/poster.webp` and `docs/poster-wide.webp` show the photos of Drupal CMS's [Dashi template](https://www.drupal.org/project/dashi), which is published under GPL-2.0-or-later. They are not covered by the MIT licence.

The mock and its presets, which `npm run dev` starts, are GPL-2.0-or-later packages of their own.

## Links

- [Druxt documentation](https://druxtjs.org)
- [Druxt Discord](https://discord.druxtjs.org)
- [`@druxt-contrib/canvas`](https://github.com/druxt-contrib/druxt-canvas)
- [decoupled-drupal-mock](https://github.com/Decipher/decoupled-drupal-mock)
