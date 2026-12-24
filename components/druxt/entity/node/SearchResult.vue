<!-- A recipe or an article as a search result: a card on its side. -->
<template>
  <DashiCard v-bind="card" horizontal />
</template>

<script>
import node from '~/mixins/node'

export default {
  mixins: [node],
}
</script>
