// SPDX-License-Identifier: GPL-2.0-or-later
//
// What the inputs of Dashi's components mean, as Tailwind classes. The
// wrappers in components/druxt/canvas/sdc/dashi-theme/ share these maps.
// Tailwind reads this file for the classes it writes, so each class is here
// in full: a name built from parts would not be found.

/** A surface's background and the text colour that reads on it. */
export const SURFACE = {
  primary: 'bg-primary text-primary-foreground',
  secondary: 'bg-secondary text-secondary-foreground',
  accent: 'bg-accent text-accent-foreground',
  muted: 'bg-muted text-foreground',
  card: 'bg-card text-card-foreground',
}

/** A heading's or a text's colour. */
export const TEXT_COLOR = {
  default: '',
  inverted: 'text-white',
  primary: 'text-primary',
  muted: 'text-muted-foreground',
  accent: 'text-secondary',
}

/** A heading's size: one of Dashi's own names, each a class in tailwind.css. */
export const HEADING_SIZE = {
  'heading-responsive-8xl': 'heading-responsive-8xl',
  'heading-responsive-7xl': 'heading-responsive-7xl',
  'heading-responsive-6xl': 'heading-responsive-6xl',
  'heading-responsive-5xl': 'heading-responsive-5xl',
  'heading-responsive-4xl': 'heading-responsive-4xl',
  'heading-responsive-3xl': 'heading-responsive-3xl',
  'heading-responsive-2xl': 'heading-responsive-2xl',
  'heading-responsive-xl': 'heading-responsive-xl',
  'heading-responsive-lg': 'heading-responsive-lg',
}

/** The size of a heading whose text_size is "default", by its level. */
export const HEADING_LEVEL_SIZE = {
  1: 'heading-responsive-5xl',
  2: 'heading-responsive-4xl',
  3: 'heading-responsive-2xl',
  4: 'heading-responsive-xl',
  5: 'heading-responsive-lg',
  6: 'heading-responsive-lg',
}

/** A text's size. */
export const TEXT_SIZE = {
  'text-xs': 'text-xs',
  'text-sm': 'text-sm',
  normal: 'text-base',
  'text-lg': 'text-lg',
  'text-xl': 'text-xl',
  'text-2xl': 'text-2xl',
  'text-3xl': 'text-3xl',
}

/** Which side a heading's text sits on. */
export const ALIGN = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

/** A section's columns on a wide screen, as shares of its width. */
export const SECTION_COLUMNS = {
  100: 'md:grid-cols-1',
  '50-50': 'md:grid-cols-2',
  '33-33-33': 'md:grid-cols-3',
  '75-25': 'md:grid-cols-[3fr_1fr]',
  '25-75': 'md:grid-cols-[1fr_3fr]',
  '67-33': 'md:grid-cols-[2fr_1fr]',
  '33-67': 'md:grid-cols-[1fr_2fr]',
  '50-25-25': 'md:grid-cols-[2fr_1fr_1fr]',
  '25-25-50': 'md:grid-cols-[1fr_1fr_2fr]',
  '25-25-25-25': 'md:grid-cols-2 lg:grid-cols-4',
}

/** The columns a section gives the rows of a view inside it. */
export const VIEW_COLUMNS = {
  '50-50': 'sm:grid-cols-2',
  '33-33-33': 'sm:grid-cols-2 lg:grid-cols-3',
  '25-25-25-25': 'sm:grid-cols-2 lg:grid-cols-4',
}

/** A grid's columns on a wide screen. */
export const GRID_COLUMNS = {
  '1 column': 'md:grid-cols-1',
  '2 columns': 'md:grid-cols-2',
  '3 columns': 'md:grid-cols-3',
  '4 columns': 'md:grid-cols-2 lg:grid-cols-4',
  '5 columns': 'md:grid-cols-3 lg:grid-cols-5',
  '6 columns': 'md:grid-cols-3 lg:grid-cols-6',
  '2 columns 75%-25%': 'md:grid-cols-[3fr_1fr]',
  '2 columns 25%-75%': 'md:grid-cols-[1fr_3fr]',
  '2 columns 67%-33%': 'md:grid-cols-[2fr_1fr]',
  '2 columns 33%-67%': 'md:grid-cols-[1fr_2fr]',
  '3 columns 50%-25%-25%': 'md:grid-cols-[2fr_1fr_1fr]',
  '3 columns 25%-25%-50%': 'md:grid-cols-[1fr_1fr_2fr]',
}

/** A section's or a grid's columns on a narrow screen. */
export const MOBILE_COLUMNS = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
}

/** The space between a group's items. */
export const GAP = {
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-10',
}

/** The space inside a group. */
export const PADDING = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-6 sm:p-10',
  xl: 'p-8 sm:p-14',
}

/** How round a group's corners are. */
export const RADIUS = {
  sm: 'rounded',
  md: 'rounded-lg',
  lg: 'rounded-2xl',
  xl: 'rounded-3xl',
}

/** Where a group's items sit across it. */
export const ITEMS = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
}

/** Where a group sits in the space its parent gives it. */
export const SELF = {
  start: 'self-start',
  center: 'self-center',
  end: 'self-end',
}

/**
 * A length Dashi gives in pixels, such as a section's "64", in rem.
 *
 * @param {string|number} pixels - The amount.
 * @returns {string|undefined} The length, or nothing for none.
 */
export const length = (pixels) => {
  const amount = Number(pixels)
  return Number.isFinite(amount) && amount > 0 ? `${amount / 16}rem` : undefined
}

/**
 * Whether an address is a page of this site, for a link that changes the page
 * without a reload.
 *
 * @param {string} href - The address.
 * @returns {boolean} True for a path, false for a fragment or another site.
 */
export const internal = (href) => /^\/(?!\/)/.test(String(href || ''))

/**
 * Whether an address can be a link: a path, a fragment, or a web, mail or
 * phone address. A browser runs a `javascript:` address, and skips the spaces
 * and control characters in one.
 *
 * @param {string} href - The address.
 * @returns {boolean} False for nothing and for any other scheme.
 */
export const linkable = (href) => {
  const address = String(href || '').replace(/[^\x21-\uffff]/g, '')
  const [, scheme] = /^([a-z][a-z\d+.-]*):/i.exec(address) || []
  return Boolean(address) && (!scheme || /^(?:https?|mailto|tel)$/i.test(scheme))
}
