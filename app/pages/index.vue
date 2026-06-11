<script setup>
const supabase = useSupabaseClient()
const { cart, customerData, addToCart } = useCart()

// Ambil campaign PO yang sedang aktif beserta produknya
const { data: campaign } = await useAsyncData('active-po', async () => {
  const { data } = await supabase
    .from('po_campaigns')
    .select('*, products(*)')
    .eq('status', 'Active')
    .single()
  return data
})

const handleCheckout = async () => {
  // Logic Integrasi WhatsApp:
  // 1. Simpan order ke database Supabase via `orders` & `order_items`
  // 2. Buat rangkuman string pesan teks
  // 3. window.open(`https://wa.me/628123xxx?text=${encodeURIComponent(pesan)}`)
}
</script>

<template>
  <UContainer class="py-8">
    <div v-if="campaign" class="space-y-6">
      <div class="bg-primary-500 text-white p-6 rounded-xl">
        <h1 class="text-2xl font-bold">{{ campaign.title }}</h1>
        <p>{{ campaign.description }}</p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <UCard v-for="product in campaign.products" :key="product.id">
          <img :src="product.image_url" class="w-full h-32 object-cover rounded-t-lg" />
          <div class="p-2">
            <h3 class="font-semibold">{{ product.name }}</h3>
            <p class="text-gray-500 text-sm">Rp {{ product.price.toLocaleString() }}</p>
            <UButton class="mt-2 w-full justify-center" @click="addToCart(product.id)">
              + Tambah
            </UButton>
          </div>
        </UCard>
      </div>
    </div>
    <div v-else class="text-center py-12">
      <p>Belum ada Pre-Order yang aktif saat ini.</p>
    </div>
  </UContainer>
</template>