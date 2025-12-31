<template>
  <div class="min-h-screen flex flex-col bg-white" style="margin: 0 !important; padding: 0 !important; width: 100vw !important; position: relative; left: 50%; right: 50%; margin-left: -50vw !important; margin-right: -50vw !important;">
    <!-- Nav is provided by App.vue to avoid duplication -->

    <!-- Header -->
    <header class="w-full landing-hero shadow-sm border-b-4 border-yellow-400 py-12" style="width: 100% !important; margin: 0 !important; padding-left: 0 !important; padding-right: 0 !important; position: relative;">
      <div style="max-width: 1200px; margin: 0 auto; padding: 0 1rem; text-align: center; position: relative; z-index: 2;">
        <h1 style="font-size: 2.5vw; font-weight: 700; color: #ffffff; margin-bottom: 0.5rem; text-align: center;">Smart Community Centre (SCC)</h1>
        <p style="font-size: 1.5vw; color: #ffffff; margin-bottom: 1rem; text-align: center;">Sistem Tempahan Kemudahan Fasiliti</p>
        <p style="font-size: 1vw; color: #ffffff; max-width: 60vw; margin: 0 auto; line-height: 1.2; text-align: center;">
          Smart Community Centre (SCC) ialah pusat komuniti moden yang menyediakan kemudahan digital, ruang pembelajaran, ruang niaga dan fasiliti latihan untuk masyarakat setempat. SCC berfungsi sebagai hab digital, keusahawanan dan pendidikan bagi menggalakkan perkembangan masyarakat berasaskan teknologi.
        </p>

      </div>
    </header>

    <!-- Main Content -->
    <div class="mx-8 after-hero"><h2 class=" text-2xl md:text-3xl font-semibold text-black text-center">Tempat Pilihan Anda</h2></div>

    <main class="flex-1 flex flex-col items-center justify-center">
      <!-- Introduction -->


      <!-- Daerah Cards Grid (4 columns) -->
      <div class="w-full max-w-4xl px-4">
        <div class="grid grid-cols-1 gap-6 md:gap-8">
          <!-- Kemasik -->
          <div
            @click="navigateToDaerah('kemasik')"
            class="w-full bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
          >
            <div class="h-80 flex items-center justify-center relative daerah-bg daerah-bg-kemasik">

              <div class="text-center w-full px-4 relative z-10">
                <h3 class="text-2xl md:text-3xl font-bold text-white mb-4">Kemasik</h3>
                <div class="flex justify-center mb-2">
                  <img src="/images/terengganu-flag-bw.png" alt="Logo Kemasik" class="w-32 h-32 object-contain">
                </div>
                <p class="text-base md:text-lg font-semibold text-white">Kemasik</p>
              </div>
              <div class="absolute inset-0 bg-black/40 z-0"></div>
            </div>
            <div class="p-6 bg-white">
              <p class="text-sm text-white-600 text-center mb-2">
                Tempahan kemudahan awam di Kemasik
              </p>
              <div class="flex items-center justify-center text-red-600 font-medium text-sm hover:text-red-700">
                <span>Klik untuk masuk →</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Copyright -->
      <div class="mt-8 text-center">
        <p class="text-xs text-gray-500">© 2025 T-Smart Booking. Hak Cipta Terpelihara. Kerajaan Negeri Terengganu.</p>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'
import usePlaceRoutes from '@/utils/placeRoutes'
const router = useRouter()
const { prefixPath } = usePlaceRoutes()

import { usePlaceStore } from '@/stores/place'

const placeStore = usePlaceStore()

// auth state is handled in the navbar; landing page no longer needs auth store

// Clear previously selected place when showing landing page
onMounted(() => {
  // only clear if a place was stored — user wants to re-select
  if (placeStore.currentPlace) {
    placeStore.clearPlace()
  }
})

const navigateToDaerah = (daerah) => {
  const placeMap = {
    'kemasik': 'Kemasik'
  }

  const placeName = placeMap[daerah]

  // persist selection immediately so navbar can react
  placeStore.setPlace(placeName)

  router.push({
    path: prefixPath('/'),
    query: { district: placeName }
  })
}

// no logout here; navbar in App.vue handles auth actions
</script>

<style scoped>
/* Register Button - Outline Style */
.register-btn {
  background: transparent;
  color: #FF8C00;
  font-weight: 600;
  padding: 0.7rem 2rem;
  border-radius: 9999px;
  font-size: 1rem;
  border: 2px solid #FF8C00;
  transition: all 0.3s ease;
  cursor: pointer;
  letter-spacing: 0.02em;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
}

.register-btn:hover {
  background: #FF8C00;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 140, 0, 0.2);
}

/* Login Button - Solid Style */
.login-btn {
  background: #111;
  color: #fff;
  font-weight: 600;
  padding: 0.7rem 2rem;
  border-radius: 9999px;
  font-size: 1rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.12);
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  letter-spacing: 0.02em;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  position: relative;
  overflow: hidden;
}

.login-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: #222;
  transition: left 0.3s ease;
  z-index: -1;
}

.login-btn:hover::before {
  left: 0;
}

.login-btn:hover {
  background: #222;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0,0,0,0.22);
}

.login-btn:active,
.register-btn:active {
  transform: translateY(0);
}

/* Icon Styling */
.icon {
  width: 1.25rem;
  height: 1.25rem;
  stroke-width: 2.5;
}

/* Responsive Design */
@media (max-width: 640px) {
  .register-btn,
  .login-btn {
    padding: 0.6rem 1.5rem;
    font-size: 0.9rem;
  }

  .icon {
    width: 1.1rem;
    height: 1.1rem;
  }
}
/* Daerah Card Backgrounds */
.daerah-bg {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
}
.daerah-bg-kemasik {
  background-image: url('/image/daerah/kemasik1.jpg');
}

/* Landing page hero background */
.landing-hero {
  background-image: linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('/image/d.png');
  background-size: cover;
  background-position: center;
  height: clamp(300px, 40vh, 400px);
  position: relative;
  padding-top: clamp(1.5rem, 4vh, 3rem);
  background-repeat: no-repeat;
  background-position: center;
}

/* Use League Spartan for landing hero headings only */
.landing-hero h1,
.landing-hero p,
.landing-hero h2 {
  font-family: 'League Spartan', 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
}

/* Small gap below the hero before the next section */
.after-hero {
  margin-top: clamp(1rem, 3vw, 2.5rem);
}

/* Top-right auth CTAs */
/* top-right auth removed — navbar provides auth buttons */
</style>
