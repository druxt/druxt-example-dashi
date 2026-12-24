<!-- A promoted recipe or article, for the rows of the "Promoted items" view
     on the front page: a card with larger words. -->
<template>
  <DashiCard v-bind="card" large />
</template>

<script>
import node from '~/mixins/node'

export default {
  mixins: [node],
}
</script>
