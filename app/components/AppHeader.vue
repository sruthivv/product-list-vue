<script setup>
const { searchQuery } = useProductState()
const currentDate = new Date().toLocaleDateString('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric'
})
</script>

<template>
  <header class="flex items-center justify-between px-4 py-4 bg-white shrink-0">
    <div class="flex flex-col">
      <h1 class="text-xl font-bold text-[#0D1B3E] tracking-tight">Welcome, Wesley Adrian</h1>
      <p class="text-gray-400 font-medium">February 25, 2026</p>
    </div>
    
    <div class="flex items-center gap-6">
      <!-- Search Input -->
      <div class="relative w-12 xl:w-72 group">
        <div class="absolute inset-y-0 left-0 flex items-center justify-center w-12 h-14 bg-white border border-gray-100 rounded-2xl shadow-sm z-10 group-focus-within:border-blue-200">
          <UIcon name="i-heroicons-magnifying-glass" class="w-5 h-5 text-gray-400" />
        </div>
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="Search Product" 
          class="hidden xl:block w-full h-14 pl-14 pr-4 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-50/30 transition-all font-medium text-gray-600 shadow-sm"
        />
      </div>
      <!-- Featured Button -->
      <button class="flex items-center gap-3 bg-[#F97316] text-white h-14 px-6 rounded-2xl font-bold shadow-xl shadow-orange-200 hover:bg-[#EA580C] transition-all whitespace-nowrap">
        <UIcon name="i-heroicons-star" class="w-5 h-5" />
        <span class="hidden lg:inline">Featured</span>
      </button>
    </div>
  </header>
</template>
