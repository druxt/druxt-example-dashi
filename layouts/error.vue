<!-- The page for a path that Drupal does not know, or that failed. -->
<template>
  <div class="page-width flex flex-col items-start gap-4 py-24">
    <h1 class="heading-responsive-5xl font-serif font-semibold tracking-tight">
      {{ error.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}
    </h1>
    <p class="text-lg text-muted-foreground">
      {{ error.statusCode === 404 ? 'There is no page at this address.' : error.message }}
    </p>
    <NuxtLink to="/" class="font-medium text-primary underline underline-offset-2">Go to the front page</NuxtLink>
  </div>
</template>

<script>
export default {
  props: {
    error: { type: Object, default: () => ({}) },
  },
}
</script>
