<script setup>
const { searchQuery, activeCategory, selectedProduct } = useProductState()
const { data: products, pending, error } = await useFetch('/api/products')

const filteredProducts = computed(() => {
  if (!products.value) return []
  
  return products.value.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesCategory = activeCategory.value === 'All' || product.category === activeCategory.value
    
    return matchesSearch && matchesCategory
  })
})
</script>

<template>
  <div v-if="pending" class="flex justify-center items-center h-64">
    <UIcon name="i-heroicons-arrow-path" class="w-12 h-12 text-blue-500 animate-spin" />
  </div>
  
  <div v-else-if="error" class="p-8 text-red-500 text-center">
    <p class="text-xl font-bold italic">Error loading products: {{ error.message }}</p>
  </div>

  <div v-else class="w-full">
    <!-- Results Header -->
    <div class="px-8 pt-8 pb-2">
      <h1 class="text-xl font-extrabold text-[#0D1B3E] tracking-tight">{{ activeCategory === 'All' ? 'Our Products' : activeCategory }}</h1>
    </div>

    <!-- Product Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 p-8">
      <ProductCard 
        v-for="product in filteredProducts" 
        :key="product.id" 
        :product="product" 
        @click="addToOrder(product)"
      />
    </div>

    <!-- Empty State -->
    <div v-if="filteredProducts.length === 0" class="flex-1 flex flex-col items-center justify-center p-8 text-center text-gray-400">
      <UIcon name="i-heroicons-magnifying-glass" class="w-20 h-20 mb-4 opacity-20" />
      <p class="text-xl font-medium">No products found for "{{ searchQuery }}"</p>
      <UButton variant="ghost" class="mt-4" @click="searchQuery = ''; activeCategory = 'All'">Clear filters</UButton>
    </div>
  </div>
</template>
