import { DruxtEntityMixin } from 'druxt-entity'

// What a wrapper for a recipe or an article works with. Druxt gives a wrapper
// the node as JSON:API sends it, in `entity`. This asks for the node's
// picture, its terms and its author in the same request, and names the parts
// a template uses.
//
// In Drupal these displays are Canvas content templates, which
// @druxt-contrib/canvas does not render, so the wrappers in
// components/druxt/entity/node/ draw them from the node's own fields.

/** What a recipe's difficulty is called. */
const DIFFICULTY = { easy: 'Easy', medium: 'Medium', hard: 'Hard' }

/**
 * Minutes as a reader says them: "45 min", "1 hr 30 min".
 *
 * @param {number} minutes - The time.
 * @returns {string} The words, or nothing for no time.
 */
export const duration = (minutes) => {
  const total = Number(minutes) || 0
  const hours = Math.floor(total / 60)
  const rest = total % 60
  return [hours && `${hours} hr`, rest && `${rest} min`].filter(Boolean).join(' ')
}

export default {
  mixins: [DruxtEntityMixin],

  // Druxt adds this to the request for the node, and puts what it brings
  // back in `entity.included`.
  druxt: {
    query: {
      include: [
        'field_featured_image.field_media_image',
        'field_recipe_category',
        'field_tags',
        'uid',
      ],
    },
  },

  computed: {
    attributes: ({ entity }) => (entity || {}).attributes || {},

    /** The author's name. */
    author() {
      return ((this.related('uid')[0] || {}).attributes || {}).display_name || ''
    },

    /** The recipe's categories and the node's tags, by name. */
    categories() {
      return this.related('field_recipe_category').map((term) => term.attributes.name)
    },
    tags() {
      return this.related('field_tags').map((term) => term.attributes.name)
    },

    /** The day the node was written, for a reader and for a machine. */
    date: ({ attributes }) => {
      const created = attributes.created ? new Date(attributes.created) : null
      if (!created || Number.isNaN(created.getTime())) return null
      return {
        iso: attributes.created,
        // The same words on the server and in the browser, whatever the
        // time zone of either.
        text: created.toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          timeZone: 'UTC',
        }),
      }
    },

    difficulty: ({ attributes }) => DIFFICULTY[attributes.field_difficulty] || '',

    /** The recipe's times and servings, each with its label. */
    facts: ({ attributes, difficulty }) =>
      [
        { label: 'Prep time', value: duration(attributes.field_preparation_time) },
        { label: 'Cooking time', value: duration(attributes.field_cooking_time) },
        { label: 'Serves', value: attributes.field_number_of_servings },
        { label: 'Difficulty', value: difficulty },
      ].filter(({ value }) => value),

    /** The node's picture: the file of its media, and the media's words. */
    image() {
      const media = this.related('field_featured_image')[0]
      const data = (((media || {}).relationships || {}).field_media_image || {}).data
      const file = data && this.included(data)
      const src = (((file || {}).attributes || {}).uri || {}).url
      if (!src) return null
      const { alt, height, width } = data.meta || {}
      return { src, alt: alt || '', height, width }
    },

    isRecipe: ({ entity }) => (entity || {}).type === 'node--recipe',
    kind: ({ isRecipe }) => (isRecipe ? 'Recipe' : 'Article'),
    summary: ({ attributes }) => attributes.field_description || '',
    title: ({ attributes }) => attributes.title || '',
    to: ({ attributes }) =>
      (attributes.path || {}).alias || `/node/${attributes.drupal_internal__nid}`,

    /** The parts a card shows, for components/dashi/Card.vue. */
    card: ({ image, kind, summary, title, to }) => ({ image, kind, summary, title, to }),
  },

  methods: {
    /**
     * A resource the request brought back with the node.
     *
     * @param {{ id: string, type: string }} linkage - The resource's type and id.
     * @returns {object|undefined} The resource.
     */
    included({ id, type }) {
      return ((this.entity || {}).included || []).find((o) => o.id === id && o.type === type)
    },

    /**
     * The resources a relationship of the node names.
     *
     * @param {string} field - The relationship's name.
     * @returns {object[]} Those the request brought back.
     */
    related(field) {
      const { data } = ((this.entity || {}).relationships || {})[field] || {}
      return []
        .concat(data || [])
        .map(this.included)
        .filter(Boolean)
    },
  },
}
