<script setup>
useHead({
  title: 'Product List',
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})
</script>

<template>
  <UApp>
    <div class="flex h-screen bg-[#F8F9FA] overflow-hidden">
      <!-- Sidebar -->
      <Sidebar />

      <!-- Main Content -->
      <div class="flex-1 flex flex-col overflow-hidden">
        <AppHeader />
        
        <main class="flex-1 overflow-y-auto">
          <NuxtPage />
        </main>
      </div>

      <!-- Order List Sidebar -->
      <OrderList />
    </div>
  </UApp>
</template>

<style>

</style>
