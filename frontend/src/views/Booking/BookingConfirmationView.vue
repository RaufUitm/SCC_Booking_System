<template>
  <div class="booking-confirmation-view">
    <div class="container">
      <div v-if="loading" class="loading">Memuatkan butiran tempahan...</div>

      <BookingSummary
        v-else-if="booking"
        :booking="booking"
        :show-actions="true"
        @cancel="handleCancel"
        @edit="handleEdit"
      />

      <EditBookingForm
        v-if="showEdit && booking"
        :booking="booking"
        @saved="handleEditSaved"
        @cancel="handleEditCancel"
      />

      <div v-else class="error">
        <p>Tempahan tidak ditemui.</p>
        <router-link :to="prefixPath('/my-bookings')" class="btn-back" :style="{ background: currentPlaceColor.main, color: '#fff' }">
          Kembali ke Tempahan Saya
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import usePlaceRoutes from '@/utils/placeRoutes'
import { useBookingStore } from '@/stores/booking'
import BookingSummary from '@/components/Booking/BookingSummary.vue'
import EditBookingForm from '@/components/Booking/EditBookingForm.vue'
import { usePlaceStore } from '@/stores/place'

const route = useRoute()
const router = useRouter()
const { prefixPath } = usePlaceRoutes()
const bookingStore = useBookingStore()

const booking = ref(null)
const loading = ref(false)
const showEdit = ref(false)

const placeStore = usePlaceStore()
const placeColors = {
  'Kemasik': { main: '#FF8C00', dark: '#b35f00', gradient: 'linear-gradient(135deg, #FF8C00 0%, #b35f00 100%)' }
}
const currentPlaceColor = computed(() => placeColors[placeStore.placeName] || placeColors['Kemasik'])

onMounted(async () => {
  await loadBooking()
})

const loadBooking = async () => {
  loading.value = true
  try {
    booking.value = await bookingStore.fetchBookingById(route.params.id)
  } catch (error) {
    console.error('Failed to load booking:', error)
  } finally {
    loading.value = false
  }
}

const handleCancel = async () => {
  if (!confirm('Adakah anda pasti mahu membatalkan tempahan ini?')) return

  try {
    await bookingStore.cancelBooking(booking.value.id)
    await loadBooking()
  } catch (error) {
    console.error('Failed to cancel booking:', error)
    alert('Gagal membatalkan tempahan. Sila cuba lagi.')
  }
}

const handleEdit = () => {
  // Open edit modal
  showEdit.value = true
}

const handleEditSaved = async (updated) => {
  // Update local booking and close modal
  booking.value = updated
  showEdit.value = false
}

const handleEditCancel = () => {
  showEdit.value = false
}
</script>

<style scoped>
.booking-confirmation-view {
  padding: 40px 0;
  min-height: calc(100vh - 200px);
  background-color: #f5f5f5;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
}

.loading,
.error {
  text-align: center;
  padding: 60px 20px;
  color: #666;
  font-size: 18px;
}

.btn-back {
  display: inline-block;
  margin-top: 20px;
  padding: 12px 30px;
  background-color: #FF8C00;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  transition: all 0.3s;
}

.btn-back:hover {
  background-color: #E67E00;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(255, 140, 0, 0.3);
}
</style>
