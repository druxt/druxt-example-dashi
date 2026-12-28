<!-- An article's own page: its title, who wrote it and when, its picture and
     its text. -->
<template>
  <article class="page-width flex flex-col gap-6 py-8">
    <DruxtBreadcrumb />
    <DruxtExampleNote
      :match="`/jsonapi/node/article/${entity.id}`"
      file="components/druxt/entity/node/article/Default.vue"
      body="Druxt Router asked Drupal what is at this address, and Drupal named an article. Druxt Entity then asked for it, with its picture, tags and author in the same request, and drew it with this file. The path of the file is the type and the view mode."
    />
    <div class="mx-auto flex w-full max-w-3xl flex-col items-start gap-6 rounded-3xl bg-card p-6 sm:p-10">
      <h1 class="heading-responsive-4xl font-serif font-semibold tracking-tight">{{ title }}</h1>
      <p class="text-sm text-muted-foreground">
        <span v-if="author">By {{ author }}{{ date ? ', ' : '' }}</span><time v-if="date" :datetime="date.iso">{{ date.text }}</time>
      </p>
      <ul v-if="tags.length" class="flex flex-wrap gap-2 text-sm" aria-label="Tags">
        <li v-for="name in tags" :key="name" class="rounded-full bg-muted px-3 py-1">{{ name }}</li>
      </ul>
      <img
        v-if="image"
        :src="image.src"
        :alt="image.alt"
        :width="image.width"
        :height="image.height"
        class="aspect-video w-full rounded-2xl object-cover"
      />
      <!-- The field's processed value: Drupal has filtered it through the
           field's text format. -->
      <div class="rich-text w-full text-lg" v-html="body" />
    </div>
  </article>
</template>

<script>
import node from '~/mixins/node'
import pageHead from '~/mixins/page-head'

export default {
  mixins: [node, pageHead],
  computed: {
    body: ({ attributes }) => (attributes.field_content || {}).processed || '',
  },
}
</script>
