export const useCart = () => {
  const cart = useState<Record<number, number>>('cart', () => ({}))
  const customerData = useState('customer', () => ({
    name: '',
    phone: '',
    address: '',
    note: ''
  }))

  // Ambil data dari localStorage saat di-mount di client
  onMounted(() => {
    const savedCustomer = localStorage.getItem('pohub_customer')
    if (savedCustomer) customerData.value = JSON.parse(savedCustomer)
  })

  // Simpan otomatis data customer tiap ada perubahan
  watch(customerData, (newVal) => {
    localStorage.setItem('pohub_customer', JSON.stringify(newVal))
  }, { deep: true })

  const addToCart = (productId: number) => {
    cart.value[productId] = (cart.value[productId] || 0) + 1
  }

  const removeFromCart = (productId: number) => {
    if (!cart.value[productId]) return
    if (cart.value[productId] === 1) {
      delete cart.value[productId]
    } else {
      cart.value[productId]--
    }
  }

  return { cart, customerData, addToCart, removeFromCart }
}