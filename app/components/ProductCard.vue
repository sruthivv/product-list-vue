<script setup>
const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const { addToOrder, isInOrder, removeFromOrder } = useProductState()

const isSelected = computed(() => isInOrder(props.product.id))

const handleToggleSelect = () => {
  if (isSelected.value) {
    removeFromOrder(props.product.id)
  } else {
    addToOrder(props.product)
  }
}

const quantity = ref(1)
</script>

<template>
  <div 
    class="bg-white border-2 rounded-md p-6 relative flex flex-col items-center group transition-all duration-300 w-full cursor-pointer"
    :class="[
      isSelected 
        ? 'border-green-500 shadow-[0_20px_40px_-15px_rgba(34,197,94,0.15)] bg-green-50/10' 
        : 'border-gray-50 shadow-sm hover:shadow-xl hover:border-blue-100'
    ]"
    @click="handleToggleSelect"
  >
    <!-- Selection Badge -->
    <div v-if="isSelected" class="absolute top-5 right-5 bg-green-500 rounded-full p-1.5 text-white shadow-lg animate-in zoom-in duration-300">
      <UIcon name="i-heroicons-check" class="w-4 h-4" />
    </div>

    <!-- Product Image -->
    <div class="relative w-full aspect-square mb-6 flex items-center justify-center bg-gray-50/50 rounded-2xl overflow-hidden p-4">
      <img :src="product.image" :alt="product.title" class="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" />
    </div>

    <!-- Product Details -->
    <div class="w-full space-y-2 flex-1 flex flex-col pt-2">
      <p class="text-gray-400 text-sm font-semibold capitalize">{{ product.category }}</p>
      <h3 class="text-lg font-bold text-[#0D1B3E] leading-tight line-clamp-2 mb-3">{{ product.title }}</h3>
      
      <div class="pt-4 border-t border-dashed border-gray-100 flex items-center justify-between mt-auto px-1">
        <span class="text-xl font-black text-[#0D1B3E] tracking-tight">${{ product.price.toFixed(0) }}</span>
        
        <div class="flex items-center bg-white rounded-full p-1 gap-2">
          <button @click.stop="quantity > 0 && quantity--" class="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-400 shadow-sm hover:text-gray-600">
            <UIcon name="i-heroicons-minus" class="w-4 h-4" />
          </button>
          <span class="font-extrabold text-[#0D1B3E] text-[15px] min-w-[12px] text-center">{{ quantity }}</span>
          <button @click.stop="quantity++" class="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#2563EB] shadow-sm hover:text-blue-700">
            <UIcon name="i-heroicons-plus" class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
