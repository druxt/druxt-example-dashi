# Agent instructions

A Druxt example site on Nuxt 2: Drupal CMS's Dashi site, a food magazine. Its
Canvas pages render through `@druxt-contrib/canvas`, its recipes and articles
through Druxt's views and entities, and Tailwind CSS styles them. It runs
against a mock Drupal, with no Drupal site. Most people meet it on StackBlitz,
which installs the root package and runs `npm run dev` in the visitor's
browser.

## Rules

- **The root `package.json` is what a visitor installs.** Never add a lint,
  test or build-time tool to it, as a dependency or a devDependency. Tools go
  in `tools/package.json`, which only contributors and the pipeline install.
  Playwright is in `test/package.json`, for the same reason.
  A change to the root's dependencies or its lock file changes every
  visitor's start, so make one only when the site itself needs it.
- **`npm install && npm run dev` must keep working**, here and on StackBlitz:
  the site on port 3000, the mock on 3005, Nuxt behind the loading page.
  StackBlitz cannot be tested from the pipeline, so say when a change to
  `scripts/` has not been tried there.
- **`DRUXT_BASE_URL` names a real Drupal, and then no mock starts.** Every
  place that reads Drupal's address reads it from there:
  `@druxt/example-tools/start` and `nuxt.config.js`.
- **`example.json` is a contract.** The list of Druxt examples reads it and
  checks this repository against it: the fields, a `dev` script, the smoke
  spec at `test/smoke.spec.mjs`, the StackBlitz link and `DRUXT_BASE_URL` in
  the README. Keep `features` and `drupalOnly` true to what the site shows.
- **A build that passes proves nothing about a Canvas page.** A component with
  no wrapper renders empty, or its children with no layout, with no error. A
  new Canvas component needs a wrapper, and the smoke spec needs to look for
  words only that wrapper renders, or for where it puts what is inside it.
  Look at the page in a browser before saying it renders.
- **The Canvas wrappers and the screenshots are GPL-2.0-or-later, and the rest
  is MIT.** The screenshots in `docs/` show the template's photos.
  `components/druxt/canvas/sdc/dashi-theme/` and `utils/dashi.js` follow the
  Dashi theme's component definitions for what each option means. Write the
  markup and the classes yourself: nothing is copied from the theme's
  templates or styles, there or anywhere else in this repository.
- **The smoke spec finds things as a reader does**: by heading, link name and
  visible text. No class selectors and no framework globals such as
  `window.$nuxt`, so the same spec can pass on a later Nuxt.
- **This repository is public.** Nothing that resolves only on a private
  network may reach a tracked file: no internal URLs, hostnames, repository
  names or issue links, in any file including comments and lock files.
  `npm run lint:private` enforces the URL-shaped half of this.
- **Conventional Commits**, and the same for pull request and merge request
  titles. This repository squash-merges, so the title becomes the commit
  subject, and a prose title breaks the next push to the target branch.
- **No AI tool is credited.** No co-author trailer naming an assistant, no
  generated-with footer, no session link, in commits, descriptions or tracked
  files. The work is the author's. The commit-msg hook rejects it locally, and
  `npm run lint:attribution` and the pipeline check the rest.
- **The coverage floor in `jest.config.js` goes up, never down.**
- **An advisory is accepted by a person, not by the check.** Do not run
  `npm run lint:audit -- --write` to make the audit pass without reading what
  it adds to `tools/audit-accepted.json`.
- **Never bypass the hooks.** If the tools are not installed, install them:
  `npm run tools:install`.

## Layout

| Path                 | Purpose                                                                |
| -------------------- | ---------------------------------------------------------------------- |
| `example.json`       | The example's manifest, which the list of Druxt examples reads         |
| `nuxt.config.js`     | The site: Druxt pointed at the mock, the Canvas module and Tailwind    |
| `components/`        | A wrapper for each Canvas component, view and node, and their card     |
| `mixins/`            | What the node wrappers share, and what the view wrappers share         |
| `layouts/`           | The header, the footer and the "Page not found" page                   |
| `tailwind.config.js` | Tailwind: the colours, the fonts and the files it reads                |
| `assets/css/`        | Tailwind's layers, and the classes the site names itself               |
| `utils/`             | Class names for the options of Dashi's components                      |
| `DEMO.md`            | The first-visit guide                                                  |
| `guide.json`         | The same steps, for "Try it" in the site                               |
| `scripts/`           | What `npm run dev` runs: `@druxt/example-tools` with this preset       |
| `test/`              | Jest tests for `guide.json` and `tools/`, and the smoke spec           |
| `tools/`             | The lint and test tools, their configuration and the repository checks |
| `.githooks/`         | Committed hooks, enabled by `npm run tools:install`                    |
| `.gitlab/scripts/`   | Content checks, copied from the standard                               |

The configuration files at the root that only point into `tools/`
(`eslint.config.js`, `commitlint.config.js`, `jest.config.js`) are there
because each tool, and the standard's checker, looks for them at the root.

## Commands

```sh
npm install            # the site, as a visitor gets it
npm run dev            # the mock on 3005, the site on 3000
npm run build          # the site built against the mock
npm run tools:install  # the lint and test tools, and the git hooks
npm test               # unit tests, coverage floor enforced
npm run test:smoke     # the site in a browser, after test:smoke:install
npm run lint           # every linter that needs no network
npm run lint:audit     # advisories, against the accepted list
```

## Toolchain

Node 22 for the tools, pinned in `.mise.toml`. The site runs on Node 18 and
later. Nuxt 2 builds with webpack 4, which needs Node's legacy OpenSSL
provider on Node 17 and later; `@druxt/example-tools/start` sets it. npm is
pinned in `packageManager`, and the pipeline takes it through corepack.

Tailwind stays on 3.4, which is a plugin of the PostCSS 8 that Nuxt 2.18
builds its styles with. `nuxt.config.js` names it in `build.postcss`, with no
other package. Tailwind 4 has an engine of its own and has not been tried
here.

## Wrappers

`@druxt-contrib/canvas` renders a Canvas component through the component
named after its id: `sdc.dashi_theme.lead-text` is
`DruxtCanvasSdcDashiThemeLeadText`, which is
`components/druxt/canvas/sdc/dashi-theme/LeadText.vue`.

- Inputs arrive as props in camelCase. An input named `style` or `class`
  cannot be a prop in Vue 2: read it from `canvas.inputs`.
- A wrapper for a code component is in `components/druxt/canvas/js/`, where its
  id says: `js.acme_banner` is `AcmeBanner.vue`, and `js.druxt_card` is
  `druxt/Card.vue`. The word "druxt" has to be a folder: Nuxt 2 drops the
  folders' names from a component's name when the file's own name begins with
  one of them.
- Tailwind writes a class only when it reads the whole name in a file. Where
  an option arrives from Drupal as a value, map each value to its classes in
  `utils/dashi.js`, and never build a class name from parts.
- Canvas's blocks have a wrapper in the module itself. A breadcrumb block is
  Druxt Breadcrumb and a views block is Druxt Views, so their looks are
  wrappers for those: `components/druxt/breadcrumb/`, `components/druxt/view/`
  and, for a view's rows, `components/druxt/entity/`.
- Druxt names an entity's wrapper by the view mode of the display Drupal
  has. A node's own page asks for `full` and Drupal answers with `default`, so
  the wrapper for a recipe's page is `node/recipe/Default.vue`.
- A link goes through `components/dashi/Link.vue`, which asks Druxt's
  `resolveLink` how an address is reached. Never test an address by hand.
- A node's formatted text is a slot named after its field.
- A wrapper that needs a node's picture or terms asks for them with
  `druxt.query.include`, as `mixins/node.js` does, and reads them from
  `entity.included`.
