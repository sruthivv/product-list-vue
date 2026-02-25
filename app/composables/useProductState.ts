interface Product {
    id: number
    title: string
    price: number
    category: string
    image: string
    description: string
    rating: {
        rate: number
        count: number
    }
}

interface OrderItem extends Product {
    quantity: number
}

export const useProductState = () => {
    const searchQuery = useState('searchQuery', () => '')
    const activeCategory = useState('activeCategory', () => 'All')
    const selectedProduct = useState<Product | null>('selectedProduct', () => null)
    const orderList = useState<OrderItem[]>('orderList', () => [])

    const subtotal = computed(() => orderList.value.reduce((acc, item) => acc + (item.price * item.quantity), 0))
    const discountAmount = computed(() => subtotal.value * 0.05) // 5% Discount
    const grandTotal = computed(() => subtotal.value - discountAmount.value)

    const addToOrder = (product: Product) => {
        const existing = orderList.value.find(item => item.id === product.id)
        if (existing) {
            existing.quantity++
        } else {
            orderList.value.push({
                ...product,
                quantity: 1
            })
        }
    }

    const isInOrder = (productId: number) => {
        return orderList.value.some(item => item.id === productId)
    }

    const removeFromOrder = (productId: number) => {
        orderList.value = orderList.value.filter(item => item.id !== productId)
    }

    const clearOrder = () => {
        orderList.value = []
    }

    return {
        searchQuery,
        activeCategory,
        selectedProduct,
        orderList,
        subtotal,
        discountAmount,
        grandTotal,
        addToOrder,
        removeFromOrder,
        clearOrder,
        isInOrder
    }
}
