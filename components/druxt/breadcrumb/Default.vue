<!-- The trail to the page, which Druxt Breadcrumb builds from the path: each
     part of it that is a page, then the page itself. -->
<template>
  <nav v-if="crumbs.length > 1" aria-label="Breadcrumb">
    <ol class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
      <li v-for="(crumb, index) in crumbs" :key="index" class="flex items-center gap-x-2">
        <span v-if="index" aria-hidden="true">/</span>
        <NuxtLink v-if="crumb.to" :to="crumb.to" class="underline underline-offset-2 hover:text-primary">{{
          crumb.text
        }}</NuxtLink>
        <span v-else aria-current="page" class="text-foreground">{{ crumb.text }}</span>
      </li>
    </ol>
  </nav>
</template>

<script>
import { DruxtBreadcrumbMixin } from 'druxt-breadcrumb'

export default {
  mixins: [DruxtBreadcrumbMixin],
  inheritAttrs: false,
}
</script>
