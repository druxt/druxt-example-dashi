<!-- The frame around every page: the header with Drupal's main menu, the
     page, and the footer. In Drupal this frame is Dashi's Canvas page
     variant, which @druxt-contrib/canvas does not render, so it is drawn
     here. -->
<template>
  <div class="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
    <a
      href="#content"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-[calc(var(--druxt-example-bar-height,0px)_+_1rem)] focus:z-20 focus:rounded focus:bg-card focus:px-4 focus:py-2"
      >Skip to content</a
    >
    <!-- What every Druxt example has over its site. `druxtExample` in
         nuxt.config.js has its settings. -->
    <DruxtExampleBar />
    <header class="sticky top-[var(--druxt-example-bar-height,0px)] z-10 border-b border-line bg-card">
      <div class="page-width flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-2">
        <NuxtLink to="/" class="font-serif text-2xl font-semibold leading-7 tracking-tight text-primary">Dashi</NuxtLink>
        <!-- DruxtMenu writes the links, and components/druxt/menu/Default.vue
             the list around them. The classes here reach the links from
             outside. -->
        <nav
          aria-label="Main"
          class="[&_a.nuxt-link-exact-active]:text-primary [&_a:hover]:text-primary [&_a]:font-medium"
        >
          <DruxtMenu name="main" />
        </nav>
      </div>
    </header>

    <main id="content" class="flex-1">
      <Nuxt />
    </main>

    <footer class="border-t border-line bg-muted text-muted-foreground">
      <div class="page-width flex flex-wrap items-center justify-between gap-4 py-8 text-sm">
        <p><strong>Dashi</strong>, a Drupal CMS site rendered by Druxt.</p>
        <!-- Canvas pages that no menu of Drupal's leads to: in Drupal the
             page variant links to them. -->
        <nav aria-label="Footer">
          <ul class="flex flex-wrap gap-x-6 gap-y-2 [&_a]:underline [&_a]:underline-offset-2">
            <li><NuxtLink to="/about-dashi">About Dashi</NuxtLink></li>
            <li><NuxtLink to="/search">Search</NuxtLink></li>
            <li><NuxtLink to="/canvas-external">Frontend components</NuxtLink></li>
          </ul>
        </nav>
      </div>
    </footer>
  </div>
</template>
