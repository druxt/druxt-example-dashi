<!-- A recipe or an article as a card, for the rows of the "All recipes",
     "Latest recipes" and "All articles" views.

     The file is under node/ on purpose. As entity/Card.vue it would be
     DruxtEntityCard, which Druxt uses for anything shown as a card. -->
<template>
  <DashiCard v-bind="card" />
</template>

<script>
import node from '~/mixins/node'

export default {
  mixins: [node],
}
</script>
