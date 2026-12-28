<!-- A page an editor built in Drupal Canvas. @druxt-contrib/canvas looks for a
     component named DruxtCanvasCanvasPage, which this file's path makes it.
     The slot is the page's Canvas components, in the editor's order, each
     drawn by its own file in sdc/ or js/. -->
<template>
  <div>
    <DruxtExampleNote
      class="mx-auto my-6 w-[calc(100%-2rem)] max-w-[69rem] sm:w-[calc(100%-3rem)]"
      :match="`/jsonapi/canvas_page/canvas_page/${entity.id}`"
      file="components/druxt/canvas/canvas/Page.vue"
      body="An editor built this page in Drupal Canvas, from components. One request to Drupal brings the list of them, with the values the editor gave each. Druxt draws each one with the Vue file that has its name. Turn on Components in the bar to see which."
    />
    <slot />
  </div>
</template>

<script>
export default {
  inheritAttrs: false,
  props: {
    entity: { type: Object, required: true },
  },
}
</script>
