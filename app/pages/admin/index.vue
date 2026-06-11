<script setup>
definePageMeta({ layout: 'admin' }) // Menggunakan layout admin khusus jika ada
const supabase = useSupabaseClient()

const { data: stats } = await useAsyncData('admin-stats', async () => {
  const { data: orders } = await supabase.from('orders').select('total_price, status')
  
  const totalOmzet = orders?.filter(o => o.status !== 'Cancelled').reduce((acc, o) => acc + o.total_price, 0) || 0
  const totalOrder = orders?.length || 0

  return { totalOmzet, totalOrder }
})
</script>

<template>
  <div class="p-6 space-y-6">
    <h1 class="text-xl font-bold">Dashboard Admin</h1>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <UCard>
        <template #header><span class="text-gray-500">Total Omzet</span></template>
        <span class="text-3xl font-bold text-green-600">Rp {{ stats?.totalOmzet.toLocaleString() }}</span>
      </UCard>
      <UCard>
        <template #header><span class="text-gray-500">Total Pesanan Masuk</span></template>
        <span class="text-3xl font-bold text-primary-600">{{ stats?.totalOrder }} Order</span>
      </UCard>
    </div>
  </div>
</template>