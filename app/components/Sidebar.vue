<script setup>
const { activeCategory } = useProductState()
const { data: products } = await useFetch('/api/products')

const categories = computed(() => {
  if (!products.value) return []
  
  const cats = products.value.reduce((acc, product) => {
    if (!acc.find(c => c.label === product.category)) {
      acc.push({
        label: product.category,
        image: product.image
      })
    }
    return acc
  }, [])

  return [
    { label: 'All', icon: 'i-heroicons-squares-2x2' },
    ...cats
  ]
})
</script>

<template>
  <div class="flex flex-col w-32 h-screen bg-white border-r border-gray-100 py-6 items-center space-y-4 overflow-y-auto shrink-0">
    <div
      v-for="cat in categories"
      :key="cat.label"
      @click="activeCategory = cat.label"
      class="flex flex-col items-center justify-center w-16 h-20 rounded-md cursor-pointer transition-all duration-200 shrink-0 group"
      :class="[
        activeCategory === cat.label 
          ? 'bg-white border-2 border-orange-400 text-orange-600' 
          : 'bg-white border-2 border-gray-50 text-gray-400 hover:border-orange-200'
      ]"
    >
      <div v-if="cat.image" class="w-10 h-10 mb-1 flex items-center justify-center p-1 group-hover:scale-110 transition-transform">
        <img :src="cat.image" :alt="cat.label" class="max-w-full max-h-full object-contain" />
      </div>
      <UIcon v-else :name="cat.icon" class="w-8 h-8 mb-1" />
      <span class="text-[9px] font-semibold uppercase tracking-wider text-center px-1 leading-tight">{{ cat.label }}</span>
    </div>
  </div>
</template>
