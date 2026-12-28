# Druxt example: Dashi

[![CI](https://github.com/druxt/druxt-example-dashi/actions/workflows/ci.yml/badge.svg?branch=1.0.x)](https://github.com/druxt/druxt-example-dashi/actions/workflows/ci.yml)
[![License: MIT and GPL-2.0-or-later](https://img.shields.io/badge/license-MIT%20and%20GPL--2.0--or--later-blue.svg)](#licence)

[Drupal CMS](https://www.drupal.org/drupal-cms)'s Dashi site, a food magazine, built with [Druxt](https://druxtjs.org) and [Tailwind CSS](https://tailwindcss.com). It runs on [recorded responses](https://github.com/Decipher/decoupled-drupal-mock), so you don't need a Drupal site.

[![The Dashi front page: a vegetarian pasta bake as the featured recipe](docs/poster-wide.webp)](https://stackblitz.com/github/druxt/druxt-example-dashi/tree/1.0.x?file=DEMO.md)

## Try it

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz_small.svg)](https://stackblitz.com/github/druxt/druxt-example-dashi/tree/1.0.x?file=DEMO.md)
[![Open in GitHub Codespaces](https://img.shields.io/badge/Open_in_GitHub_Codespaces-24292f?logo=github&logoColor=white)](https://codespaces.new/druxt/druxt-example-dashi?quickstart=1)

Or on your own machine:

```sh
npm install
npm run dev
```

Open <http://localhost:3000>. Press **Try it** in the bar for four small changes to make, which [DEMO.md](DEMO.md) has too. **Notes** shows and hides the explanations in the pages, and **Components** shows which file draws each part, and its code.

| Recipes                                                                               | A recipe                                                                                          | Articles                                                          |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| ![The recipes page: a featured recipe above a row of recipe cards](docs/recipes.webp) | ![A Thai green curry recipe, with its photo, times, ingredients and directions](docs/recipe.webp) | ![The articles page: a grid of article cards](docs/articles.webp) |

## What it shows

- Pages built in [Drupal Canvas](https://www.drupal.org/project/canvas), through [`@druxt-contrib/canvas`](https://github.com/druxt-contrib/druxt-canvas)
- Recipes and articles drawn from their Drupal fields, through Druxt Entity
- Lists of content, through Druxt Views
- The breadcrumb and main menu, through Druxt Breadcrumb and Druxt Menu

## How it works

Druxt draws each part of a page with the Vue component that matches its name in Drupal:

| In Drupal                                     | In `components/druxt/`               |
| --------------------------------------------- | ------------------------------------ |
| `sdc.dashi_theme.heading`, a Canvas component | `canvas/sdc/dashi-theme/Heading.vue` |
| `js.druxt_card`, a Canvas code component      | `canvas/js/druxt/Card.vue`           |
| A recipe in a list                            | `entity/node/Card.vue`               |
| A recipe on its own page                      | `entity/node/recipe/Default.vue`     |
| The recipes view                              | `view/Recipes.vue`                   |

What an editor typed arrives as props. Change the file and every use of it changes.

## Use your own Drupal

```sh
DRUXT_BASE_URL=https://drupal.example.com npm run dev
```

The site needs Drupal CMS with its Dashi template. See [Drupal setup](https://github.com/druxt-contrib/druxt-canvas/blob/0.x/docs/drupal-setup.md) for the modules and permissions.

## Good to know

- A Canvas component with no matching file renders empty. It is not an error.
- The recording has no search index, so the search page finds nothing.
- The header and footer are this site's own, in `layouts/default.vue`.
- The site is read-only, and in English only.

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) covers the tests and code checks. Questions are welcome on the [Druxt Discord](https://discord.druxtjs.org).

## Licence

[MIT](LICENSE), except:

- `components/druxt/canvas/sdc/dashi-theme/` and `utils/dashi.js` follow the Dashi theme, so they are [GPL-2.0-or-later](components/druxt/canvas/sdc/dashi-theme/LICENSE).
- The screenshots in `docs/` show photos from Drupal CMS's [Dashi template](https://www.drupal.org/project/dashi), which is GPL-2.0-or-later.
