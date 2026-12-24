<!-- A recipe or an article as a teaser: the same card, for one node shown on
     its own. -->
<template>
  <DashiCard v-bind="card" horizontal />
</template>

<script>
import node from '~/mixins/node'

export default {
  mixins: [node],
}
</script>
