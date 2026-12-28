# Welcome to the Druxt example

This is a whole website, and you are looking at it in your browser. You
install nothing on your computer, and your changes stay inside this example.
Break it as much as you like. To start again, reload the page in StackBlitz,
or run `git checkout . && git clean -fd` in the terminal in GitHub Codespaces.

The site is Dashi, a food magazine made with Drupal CMS. An editor builds its
front page and its lists in Drupal Canvas by placing components, and writes
each recipe and article as content. Druxt draws every page from what Drupal
sends, using Vue components you can edit.

Reading tip: this file reads fine as it is. For a formatted view, press the
"Open Preview to the Side" button at the top right of the editor.

## How the screen is laid out

- On the left, the files. This is the code of the site.
- On the right, the site itself, live.
- At the bottom, the terminal, where the site was started.

The first start takes a few minutes. In GitHub Codespaces, GitHub first shows
a warning page about a development port in its place: choose Continue. When
the site appears on the right, you are ready.

The dark bar over the site is the example's own. **Try it** opens the same
steps as below. **Notes** shows and hides the explanations in the pages, and
each one can show what Drupal sent. **Components** outlines the parts of the
page: click one to see the file that draws it, and its code. On a phone, these
two are in the menu. The name on the left goes to the other Druxt examples.

## Four things to try

Each step names a file. Click it in the file list on the left to open it,
or press "Open in the editor" in "Try it". Save with Ctrl+S, or Cmd+S on a
Mac. The site on the right follows.

A change is shown as a diff: the line to take out starts with -, and the
line to put in starts with +. Type the line without its sign.

### 1. Change every heading at once

Open: components/druxt/canvas/sdc/dashi-theme/Heading.vue

In the template, swap this line:

    - <template v-else>{{ headingText }}</template>
    + <template v-else>Druxt: {{ headingText }}</template>

Save. Every heading on the "About Dashi" page now starts with "Druxt:". One
component draws them all, and the page did not reload.

Drupal calls this component `sdc.dashi_theme.heading`. The file's path gives
it the name DruxtCanvasSdcDashiThemeHeading, and that is how the two meet.

### 2. Restyle the cards with Tailwind

Open: components/dashi/Card.vue

Swap this line:

    - <p class="text-xs font-semibold uppercase tracking-widest text-primary">{{ kind }}</p>
    + <p class="text-xs font-semibold uppercase italic tracking-widest text-secondary">{{ kind }}</p>

Save. The word above the title of every card on the front page turns green
and slants.

The classes are Tailwind's utilities. Tailwind writes the CSS for a class the
first time it reads it in a file. `secondary` is a colour in
tailwind.config.js.

### 3. See what Drupal sends

There is no Drupal site here. A mock replays the answers a real Drupal CMS
site gave, and Druxt cannot tell the difference.

Open: nuxt.config.js

The "druxt" section points Druxt at the mock with this line, and Druxt sends
its requests there through the site's own address:

    baseUrl: backend

To see one of those answers, replace everything after the site's address
with:

    /jsonapi/canvas_page/canvas_page

Each page has a list of components. Each component has an id, such as
`sdc.dashi_theme.heading`, and the values an editor gave it.

### 4. Change the frame around every page

Open: layouts/default.vue

Near the end, swap this line:

    - <p><strong>Dashi</strong>, a Drupal CMS site rendered by Druxt.</p>
    + <p><strong>Dashi</strong>, a Drupal CMS site I have changed.</p>

Save. The footer of every page changes. The header in the same file holds
Drupal's main menu, which Druxt draws from what Drupal sends.

## Turning the bar off

The bar's buttons hide the notes and the components, and the browser remembers
it.

To have the site alone, open nuxt.config.js. The "druxtExample" section is
what the bar, the notes and the rest read. Put this in place of the whole
section:

    druxtExample: false,

The site draws none of them then. They come from the `@druxt/example-tools`
package, which every Druxt example shares.

## Where to go next

- The Druxt documentation: <https://druxtjs.org>
- Druxt's Canvas module: <https://github.com/druxt-contrib/druxt-canvas>
- This example's code: <https://github.com/druxt/druxt-example-dashi>
- README.md, in the file list, explains how the example is built.
