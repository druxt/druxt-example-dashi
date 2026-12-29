import { expect, test } from '@playwright/test'

// The smoke spec: what a visitor to the site sees and does, and nothing about
// how the site is built. It names pages by their headings and links by their
// words, so it reads the same site whether Nuxt 2 or a later Nuxt renders it.
// A port of the site to another Druxt line is done when this file, unchanged,
// passes on it.
//
// Seven of the pages here are Drupal Canvas pages, and a Canvas component the
// site has no wrapper for is not an error: it renders nothing, or its
// children with no layout, and the build stays green. So each test asks for
// words that only a rendered component writes, or for where a component puts
// what is inside it.

// One width for every run: the menu is a row of links at this width, and the
// columns the tests measure are side by side.
test.use({ viewport: { width: 1280, height: 900 } })

let errors

test.beforeEach(({ page }) => {
  errors = []
  page.on('pageerror', (error) => errors.push(String(error)))
})

// A page that throws still paints what the server sent, and then does nothing.
test.afterEach(() => {
  expect(errors).toEqual([])
})

/** The site's own menu, among the page's other navigation. */
const menu = (page) => page.getByRole('navigation', { name: 'Main' })

/** The page itself, without the header and footer around it. */
const content = (page) => page.getByRole('main')

/** The trail to the page, which Canvas's breadcrumb block draws. */
const trail = (page) => content(page).getByRole('navigation', { name: 'Breadcrumb' })

/** A recipe or an article in a list, by its title. */
const card = (page, name) =>
  content(page)
    .getByRole('article')
    .filter({ has: page.getByRole('link', { name, exact: true }) })

/** Where something is on the page. */
const box = async (locator) => {
  await expect(locator).toBeVisible()
  return locator.boundingBox()
}

// The port answers with the loading page, then with Nuxt's build progress, long
// before it answers with the site.
test.beforeAll('the site is up', async ({ request }) => {
  test.setTimeout(300000)
  await expect
    .poll(async () => (await request.get('/')).text(), { timeout: 290000 })
    .toMatch(/<title[^>]*>Home \| Dashi/)
})

// What the Druxt examples share: the bar over the site, the notes in its pages,
// the code behind each part, and "Try it".
test.describe('smoke: the example tools', () => {
  const bar = (page) => page.getByRole('navigation', { name: 'About this example' })
  const panel = (page, name) => page.getByRole('complementary', { name, exact: true })
  // The first is the page's own. A view in the page has one too.
  const note = (page) => panel(page, 'How this page works').first()

  // The buttons are there before Nuxt is ready to hear them.
  const press = (button, name, value) =>
    expect(async () => {
      if ((await button.getAttribute(name)) !== value) await button.click()
      await expect(button).toHaveAttribute(name, value, { timeout: 500 })
    }).toPass()

  test('one button hides the notes on every page', async ({ page }) => {
    await page.goto('/about-dashi')
    await expect(note(page)).toBeVisible()
    await press(bar(page).getByRole('button', { name: 'Notes' }), 'aria-pressed', 'false')
    await expect(note(page)).toBeHidden()
    await page.goto('/recipes')
    await expect(content(page).getByRole('heading').first()).toBeVisible()
    await expect(note(page)).toBeHidden()
  })

  test('a note folds out what Drupal answers', async ({ page }) => {
    await page.goto('/about-dashi')
    const raw = note(page).getByRole('button', { name: 'Raw JSON:API' })
    await press(raw, 'aria-expanded', 'true')
    await expect(note(page)).toContainText('/jsonapi/canvas_page/canvas_page')
    await expect(note(page)).toContainText('200 OK')
    await expect(note(page).getByRole('region', { name: 'The answer, as JSON' })).toContainText(
      '"canvas_page--canvas_page"'
    )
  })

  test('a note shows its own page again, after another page', async ({ page }) => {
    const raw = note(page).getByRole('button', { name: 'Raw JSON:API' })
    // The page asked for. A page on its way out can take its open note with it,
    // so each try is short.
    const asked = async () => {
      if ((await raw.getAttribute('aria-expanded')) !== 'true') await raw.click({ timeout: 1000 })
      await expect(note(page)).toContainText('200 OK', { timeout: 1000 })
      return (await note(page).innerText()).match(/canvas_page\/canvas_page\/[\w-]+/)[0]
    }
    let own
    await page.goto('/')
    await expect(async () => {
      own = await asked()
    }).toPass()
    await menu(page).getByRole('link', { name: 'Recipes', exact: true }).click()
    await expect(page).toHaveURL(/recipes$/)
    await expect(async () => expect(await asked()).not.toBe(own)).toPass()
    await page.goBack()
    await expect(page).toHaveURL(/\/$/)
    await expect(async () => expect(await asked()).toBe(own)).toPass()
  })

  test('the components have names, and show the code that drew them', async ({ page }) => {
    await page.goto('/about-dashi')
    await press(bar(page).getByRole('button', { name: 'Components' }), 'aria-pressed', 'true')
    const part = page
      .getByRole('navigation', { name: 'Components on this page' })
      .getByRole('button', { name: 'Show the code of DruxtMenu' })
      .first()
    await part.focus()
    await page.keyboard.press('Enter')
    const code = panel(page, 'DruxtMenu')
    await expect(code).toContainText('components/druxt/menu/Default.vue')
    await expect(code).toContainText('<template>')
    await page.keyboard.press('Escape')
    await expect(code).toHaveCount(0)
    await expect(part).toBeFocused()
  })

  test('"Try it" opens a step, and shows its file', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    await page.goto('/')
    const steps = panel(page, 'Try it')
    await expect(steps).toBeHidden()
    await press(bar(page).getByRole('button', { name: 'Try it' }), 'aria-expanded', 'true')
    await steps.getByRole('button', { name: 'Restyle the cards with Tailwind' }).click()
    await expect(steps.getByRole('link', { name: 'Go to the front page' })).toBeVisible()
    await steps.getByRole('button', { name: 'Show the code' }).click()
    await expect(panel(page, 'Card.vue')).toContainText('TRY IT')
  })

  // A page can have a part that looks like it, from a file the step leaves alone.
  test('"Show me" lights the part that the step changes', async ({ page }) => {
    await page.goto('/')
    const steps = panel(page, 'Try it')
    await press(bar(page).getByRole('button', { name: 'Try it' }), 'aria-expanded', 'true')
    await steps.getByRole('button', { name: 'Restyle the cards with Tailwind' }).click()
    await steps.getByRole('button', { name: 'Show me' }).click()
    await expect(page.locator('.druxt-example-lit')).toContainText('Article')
  })

  test('the bar does not cover the link to the content', async ({ page }) => {
    await page.goto('/')
    const skip = page.getByRole('link', { name: 'Skip to content' })
    await skip.focus()
    const { x, y, width, height } = await skip.boundingBox()
    const top = ([left, down]) => document.elementFromPoint(left, down).textContent.trim()
    expect(await page.evaluate(top, [x + width / 2, y + height / 2])).toBe('Skip to content')
  })

  test('the name in the bar goes to the other examples', async ({ page }) => {
    await page.goto('/about-dashi')
    await bar(page).getByLabel('Dashi: go to another example').click()
    await expect(bar(page).getByRole('link', { name: /^Umami/ })).toBeVisible()
    await expect(bar(page).getByRole('link', { name: /^Commerce/ })).toBeVisible()
    await expect(bar(page).getByRole('link', { name: 'All examples' })).toBeVisible()
  })
})

test.describe('smoke', () => {
  test('the front page is the Canvas page Drupal names as its home', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Home \| Dashi/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    for (const name of ['Home', 'Articles', 'Recipes']) {
      await expect(menu(page).getByRole('link', { name, exact: true })).toBeVisible()
    }
    // The featured recipe: a views block, whose one row is a recipe in the
    // hero view mode.
    await expect(content(page).getByText('Featured recipe', { exact: true })).toBeVisible()
    await expect(
      content(page).getByRole('heading', { level: 2, name: 'Super easy vegetarian pasta bake' })
    ).toBeVisible()
    await expect(
      content(page).getByRole('link', { name: 'View recipe: Super easy vegetarian pasta bake' })
    ).toBeVisible()
    await expect(
      content(page).getByRole('img', { name: /Mouth watering vegetarian pasta bake/ })
    ).toBeVisible()
    // The promoted items: a second views block, an article and then the two
    // recipes of the display attached to it.
    await expect(card(page, 'Give your oatmeal the ultimate makeover')).toContainText('Article')
    await expect(card(page, 'Give your oatmeal the ultimate makeover')).toContainText(
      /oatmeal is boring, right\?/
    )
    await expect(card(page, 'Borscht with pork ribs')).toHaveCount(2)
    // A heading component, in a section.
    await expect(
      content(page).getByRole('heading', {
        level: 2,
        name: 'Explore recipes across every type of occasion, ingredient, and skill level',
      })
    ).toBeVisible()
    // The latest recipes: a third views block. Its section asks for four
    // columns, so the four cards share a row.
    const latest = []
    for (const name of ['Borscht with pork ribs', 'Fiery chili sauce']) {
      latest.push(await box(card(page, name).last()))
    }
    for (const name of ['Crema catalana', 'Thai green curry']) {
      await expect(card(page, name)).toContainText('Recipe')
      latest.push(await box(card(page, name)))
    }
    for (const [index, place] of latest.entries()) {
      expect(Math.abs(place.y - latest[0].y)).toBeLessThan(2)
      if (index) expect(place.x).toBeGreaterThan(latest[index - 1].x + latest[index - 1].width)
    }
  })

  test('the server sends the front page with its components in it', async ({ page }) => {
    // The markup as the server sent it: what a crawler and a reader with
    // scripts off both get.
    const response = await page.request.get('/')
    expect(response.status()).toBe(200)
    const html = await response.text()
    expect(html).toMatch(/<html[^>]*\slang="en"/)
    expect(html).toMatch(/<h2[^>]*>\s*Super easy vegetarian pasta bake\s*</)
    expect(html).toMatch(/<h2[^>]*>\s*Explore recipes across every type of occasion/)
    expect(html).toMatch(/<h3[^>]*>\s*<a[^>]*>\s*Crema catalana\s*</)
    // Data that a wrapper was given and did not take, written as an attribute.
    expect(html).not.toContain('="[object Object]')
  })

  test('the menu leads to the recipes, and a card to a recipe', async ({ page }) => {
    await page.goto('/')
    await menu(page).getByRole('link', { name: 'Recipes', exact: true }).click()
    await expect(page).toHaveURL(/\/recipes$/)
    await expect(page).toHaveTitle(/Recipes \| Dashi/)
    await expect(content(page).getByRole('heading', { level: 2, name: 'Recipes' })).toBeVisible()
    // This page's featured recipe is another display of the same view.
    await expect(
      content(page).getByRole('link', { name: 'View recipe: Borscht with pork ribs' })
    ).toBeVisible()
    await expect(trail(page).getByRole('link', { name: 'Home' })).toBeVisible()
    await expect(trail(page)).toContainText('Recipes')
    // Every recipe, each a card: the featured one is not a card.
    await expect(content(page).getByRole('article').getByRole('heading', { level: 3 })).toHaveCount(
      10
    )
    await expect(card(page, 'Deep mediterranean quiche')).toContainText(/Italian inspired quiche/)

    // A recipe is a node, not a Canvas page. Druxt draws it from its fields.
    await card(page, 'Fiery chili sauce').getByRole('link').click()
    await expect(page).toHaveURL(/\/recipes\/fiery-chili-sauce$/)
    await expect(page).toHaveTitle(/Fiery chili sauce/)
    await expect(
      content(page).getByRole('heading', { level: 1, name: 'Fiery chili sauce' })
    ).toBeVisible()
    await expect(content(page).getByRole('heading', { name: 'Ingredients' })).toBeVisible()
    await expect(content(page).getByText('250ml malt vinegar')).toBeVisible()
    await expect(content(page).getByText(/Preheat the oven to 400°F/)).toBeVisible()
    await expect(content(page).getByText('Accompaniments', { exact: true })).toBeVisible()
    await expect(content(page).getByText('50 min', { exact: true })).toBeVisible()
    await expect(
      content(page).getByRole('img', { name: /chilies, onions, and garlic/ })
    ).toBeVisible()
    await trail(page).getByRole('link', { name: 'Recipes' }).click()
    await expect(page).toHaveURL(/\/recipes$/)
  })

  test('the menu leads to the articles, and a card to an article', async ({ page }) => {
    await page.goto('/')
    await menu(page).getByRole('link', { name: 'Articles', exact: true }).click()
    await expect(page).toHaveURL(/\/articles$/)
    await expect(page).toHaveTitle(/Articles \| Dashi/)
    const heading = content(page).getByRole('heading', { level: 1, name: 'Articles' })
    await expect(trail(page)).toContainText('Articles')
    await expect(content(page).getByRole('article')).toHaveCount(8)
    // A section keeps what is in it to the page's width, in line with the
    // site's name in the header.
    const name = await box(page.getByRole('banner').getByRole('link', { name: 'Dashi' }))
    expect(Math.abs((await box(heading)).x - name.x)).toBeLessThan(2)

    await card(page, 'The Umami guide to our favorite mushrooms').getByRole('link').click()
    await expect(page).toHaveURL(/\/articles\/the-umami-guide-to-our-favorite-mushrooms$/)
    await expect(
      content(page).getByRole('heading', {
        level: 1,
        name: 'The Umami guide to our favorite mushrooms',
      })
    ).toBeVisible()
    await expect(content(page).getByText(/^By \S+/)).toBeVisible()
    await expect(content(page).getByText('Mushrooms', { exact: true })).toBeVisible()
    await expect(content(page).getByText(/Try the lovely/)).toBeVisible()
  })

  test('the page about Dashi has its words beside its picture', async ({ page }) => {
    await page.goto('/about-dashi')
    await expect(page).toHaveTitle(/About Dashi \| Dashi/)
    const heading = content(page).getByRole('heading', { level: 1, name: 'About Dashi' })
    // A text component, whose words arrive as HTML.
    await expect(content(page).getByText(/Pronounced/)).toBeVisible()
    await expect(content(page).getByText('dah-shee', { exact: true })).toBeVisible()
    // A lead text component.
    await expect(
      content(page).getByText(/Dashi is the foundational stock of Japanese cuisine/)
    ).toBeVisible()
    // A views block with one picture from the media library.
    const picture = content(page).getByRole('img', {
      name: 'Two issues of Dashi Food Magazine, fanned out on a red background',
    })
    // A grid puts the group of words and the picture in two columns.
    const words = await box(heading)
    expect((await box(picture)).x).toBeGreaterThanOrEqual(words.x + words.width)
    await expect(
      content(page).getByRole('heading', { level: 2, name: 'Cooking Up Something New' })
    ).toBeVisible()
    await expect(
      content(page).getByRole('heading', { level: 2, name: 'Same Kitchen, New Stock' })
    ).toBeVisible()
    await expect(content(page).getByRole('link', { name: 'pasta bake' })).toBeVisible()
    await expect(trail(page).getByRole('link', { name: 'Home' })).toBeVisible()
  })

  test('a heading that links to a file in Drupal opens the file', async ({ page }) => {
    const file = '/sites/default/files/report.txt'
    await page.route(`**${file}`, (route) => route.fulfill({ body: 'The yearly report' }))
    // No heading on the recorded pages leads to a file, so this one is given one.
    await page.route('**/jsonapi/canvas_page/canvas_page/*', async (route) => {
      const response = await route.fetch()
      const json = await response.json()
      for (const { inputs_resolved: inputs } of json.data.attributes.components) {
        if (inputs && inputs.heading_text === 'Same Kitchen, New Stock') inputs.url = file
      }
      await route.fulfill({ response, json })
    })
    await page.goto('/')
    await page.getByRole('link', { name: 'About Dashi', exact: true }).click()
    await content(page).getByRole('link', { name: 'Same Kitchen, New Stock' }).click()
    await expect(page.getByText('The yearly report')).toBeVisible()
  })

  test('the search page has a search box', async ({ page }) => {
    await page.goto('/search')
    await expect(content(page).getByRole('heading', { level: 1, name: 'Search' })).toBeVisible()
    // The view's exposed filter. What a search finds is Drupal's to say: the
    // mock has no search index.
    const words = content(page).getByRole('searchbox', { name: 'Search recipes and articles' })
    await words.fill('soup')
    await content(page).getByRole('button', { name: 'Search' }).click()
    await expect(page).toHaveURL(/keywords.*soup/)
    await expect(words).toHaveValue('soup')
    // The link to the search page starts over, and the same words can be
    // searched for again.
    await page
      .getByRole('navigation', { name: 'Footer' })
      .getByRole('link', { name: 'Search' })
      .click()
    await expect(page).not.toHaveURL(/keywords/)
    await expect(words).toHaveValue('')
    await words.fill('soup')
    await content(page).getByRole('button', { name: 'Search' }).click()
    await expect(page).toHaveURL(/keywords.*soup/)
  })

  test('asks Drupal only for the fields an article has', async ({ page }) => {
    // Drupal refuses the whole request for a field the content type does not
    // have. The mock answers it, so the request itself is what to look at.
    const asked = []
    page.on('request', (request) => {
      const url = decodeURIComponent(request.url())
      if (url.includes('/node/article')) asked.push(url)
    })
    await page.goto('/')
    await menu(page).getByRole('link', { name: 'Articles', exact: true }).click()
    await card(page, 'The Umami guide to our favorite mushrooms').getByRole('link').click()
    await expect(content(page).getByRole('heading', { level: 1, name: /mushrooms/ })).toBeVisible()
    expect(asked.some((url) => url.includes('field_featured_image'))).toBe(true)
    expect(asked.filter((url) => url.includes('field_recipe'))).toEqual([])
  })

  test('the frontend components page draws each code component', async ({ page }) => {
    await page.goto('/canvas-external')
    await expect(page).toHaveTitle(/Frontend components \| Dashi/)
    // A card, with a menu in its slot.
    await expect(content(page).getByRole('heading', { name: 'A Druxt card' })).toBeVisible()
    await expect(content(page).getByText('Props arrive as data.')).toBeVisible()
    await expect(
      content(page)
        .getByRole('navigation', { name: 'main menu' })
        .getByRole('link', { name: 'Recipes' })
    ).toBeVisible()
    // A view. Drupal lists the latest Canvas pages. The mock has no rows for
    // it, so Druxt Views writes the view's own words for none.
    await expect(
      content(page)
        .getByText('You have not created any pages yet.')
        .or(content(page).getByRole('link', { name: 'About Dashi' }))
        .first()
    ).toBeVisible()
    // An entity: a recipe, as a teaser.
    await expect(card(page, 'Fiery chili sauce')).toContainText(
      /Take care when handling chili peppers/
    )
  })

  test("Drupal's own page for a missing page is a panel of words", async ({ page }) => {
    await page.goto('/404')
    const heading = content(page).getByRole('heading', {
      level: 1,
      name: 'Something doesn’t smell right',
    })
    await expect(content(page).getByText(/Whatever was cooking here has boiled over/)).toBeVisible()
    // A group with a background and padding: its words sit in from the edge
    // that the site's name in the header marks.
    const name = await box(page.getByRole('banner').getByRole('link', { name: 'Dashi' }))
    expect((await box(heading)).x).toBeGreaterThan(name.x + 16)
    await expect(content(page).getByRole('link', { name: 'front page' })).toHaveAttribute(
      'href',
      '/'
    )
  })

  test('a path Drupal does not know is a page that says so', async ({ page }) => {
    const response = await page.goto('/no-such-page')
    expect(response.status()).toBe(404)
    await expect(
      content(page).getByRole('heading', { level: 1, name: 'Page not found' })
    ).toBeVisible()
    await content(page).getByRole('link', { name: 'Go to the front page' }).click()
    await expect(
      content(page).getByRole('heading', { level: 2, name: 'Super easy vegetarian pasta bake' })
    ).toBeVisible()
  })
})
