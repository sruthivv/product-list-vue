<script setup>
const { orderList, removeFromOrder, clearOrder, subtotal, discountAmount, grandTotal } = useProductState()

const totalCount = computed(() => orderList.value.reduce((acc, item) => acc + item.quantity, 0))
const customers = ['Walk in Customer', 'James Anderson', 'Wesley Adrian']
const selectedCustomer = ref('Walk in Customer')
</script>

<template>
  <div class="w-[400px] bg-white border-l border-gray-100 flex flex-col h-screen overflow-hidden shrink-0">
    <!-- Header -->
    <div class="p-8 pb-4 flex items-center justify-between">
      <h2 class="text-3xl font-bold text-[#0D1B3E] tracking-tight">Order List</h2>
      <div class="flex items-center space-x-3">
        <span class="bg-[#0D1B3E] text-white text-[11px] font-bold px-3 py-1.5 rounded-sm">#ORD123</span>
        <button class="w-10 h-10 flex items-center justify-center bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors">
          <UIcon name="i-heroicons-shopping-bag" class="w-5 h-5" />
        </button>
      </div>
    </div>

    <div class="flex-1 overflow-y-auto px-8 space-y-6 pb-4 pt-4">
      <!-- Order Details -->
      <section class="space-y-4">
        <!-- Table Header -->
        <div class="flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-widest px-2">
          <span>Item</span>
          <div class="flex items-center gap-12 mr-2">
            <span>QTY</span>
            <span class="w-16 text-right">Cost</span>
          </div>
        </div>

        <!-- Items List -->
        <div class="space-y-4 overflow-y-auto max-h-[300px] pr-2">
          <div v-for="item in orderList" :key="item.id" class="flex items-center justify-between px-2">
            <div class="flex items-center gap-3 flex-1">
              <button @click="removeFromOrder(item.id)" class="text-gray-300 hover:text-red-500 transition-colors">
                <UIcon name="i-heroicons-trash" class="w-5 h-5" />
              </button>
              <span class="text-[#475569] font-semibold text-sm line-clamp-1 max-w-[140px]">{{ item.title }}</span>
            </div>

            <div class="flex items-center gap-6">
              <div class="flex items-center bg-[#F1F5F9] rounded-full p-0.5 gap-3">
                <button @click="item.quantity > 1 && item.quantity--" class="w-6 h-6 rounded-full bg-white flex items-center justify-center text-gray-400 shadow-sm">
                  <UIcon name="i-heroicons-minus" class="w-3 h-3" />
                </button>
                <span class="font-extrabold text-[#0D1B3E] text-xs min-w-[10px] text-center">{{ item.quantity }}</span>
                <button @click="item.quantity++" class="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#2563EB] shadow-sm">
                  <UIcon name="i-heroicons-plus" class="w-3 h-3" />
                </button>
              </div>
              <span class="font-bold text-[#0D1B3E] text-base w-16 text-right">${{ (item.price * item.quantity).toFixed(0) }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Discount Section -->
      <div v-if="orderList.length > 0" class="bg-[#F5F3FF] border border-[#DDD6FE] rounded-2xl p-5 flex items-center justify-between group relative overflow-hidden">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-[#7C3AED] rounded-xl flex items-center justify-center text-white shrink-0">
            <UIcon name="i-heroicons-cog-8-tooth" class="w-7 h-7" />
          </div>
          <div>
            <h4 class="font-bold text-[#7C3AED] text-lg">Discount 5%</h4>
            <p class="text-[#6D28D9] opacity-60 text-[13px] font-medium">For $20 Minimum Purchase, all Items</p>
          </div>
        </div>
        <button class="text-[#9CA3AF] hover:text-red-500 transition-colors">
          <UIcon name="i-heroicons-trash" class="w-5 h-5" />
        </button>
      </div>

      <!-- Payment Summary -->
      <section v-if="orderList.length > 0" class="pt-6 space-y-4">
        <h3 class="text-xl font-bold text-[#0D1B3E]">Payment Summary</h3>
        
        <div class="space-y-3 px-2">
          <div class="flex justify-between items-center text-gray-500 font-semibold">
            <span>Subtotal</span>
            <span class="text-[#0D1B3E]">${{ subtotal.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between items-center text-gray-500 font-semibold">
            <span>Discount (5%)</span>
            <span class="text-red-500">-${{ discountAmount.toFixed(2) }}</span>
          </div>
          <div class="h-px bg-gray-50 my-2"></div>
          <div class="flex justify-between items-center pt-2">
            <span class="text-xl font-extrabold text-[#0D1B3E]">Total Amount</span>
            <span class="text-2xl font-black text-[#0D1B3E]">${{ grandTotal.toFixed(2) }}</span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.animate-spin-slow {
  animation: spin 3.5s linear infinite;
}
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

select {
  background-image: none !important;
}

::-webkit-scrollbar {
  width: 5px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #f1f5f9;
  border-radius: 10px;
}
</style>
