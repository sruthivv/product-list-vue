export default defineEventHandler(async (event) => {
  try {
    const products = await $fetch('https://fakestoreapi.com/products')
    return products
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to fetch products from external API'
    })
  }
})
