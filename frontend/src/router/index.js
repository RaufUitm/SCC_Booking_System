// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landing',
      component: () => import('../views/LandingPage.vue'),
      meta: { requiresAuth: false }
    },
    // Kemasik routes (single-district)
    {
      path: '/kemasik',
      name: 'kemasik-home',
      component: () => import('../views/Home.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/kemasik/login',
      name: 'kemasik-login',
      component: () => import('../views/Auth/Login.vue'),
      meta: { requiresAuth: false, guestOnly: true, hideNav: true }
    },
    {
      path: '/kemasik/register',
      name: 'kemasik-register',
      component: () => import('../views/Auth/Register.vue'),
      meta: { requiresAuth: false, guestOnly: true, hideNav: true }
    },
    {
      path: '/kemasik/facilities',
      name: 'kemasik-facilities',
      component: () => import('../views/Facilities/FacilitiesView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/kemasik/facilities/:id',
      name: 'kemasik-facility-detail',
      component: () => import('../views/Facilities/FacilityDetailView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/kemasik/booking/:facilityId',
      name: 'kemasik-booking',
      component: () => import('../views/Booking/BookingView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/kemasik/my-bookings',
      name: 'kemasik-my-bookings',
      component: () => import('../views/Booking/MyBookingsView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/kemasik/booking-confirmation/:id',
      name: 'kemasik-booking-confirmation',
      component: () => import('../views/Booking/BookingConfirmationView.vue'),
      meta: { requiresAuth: true }
    },
    // Generic place-prefixed routes (multi-tenancy)
    {
      path: '/:place',
      name: 'place-home',
      component: () => import('../views/Home.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/:place/login',
      name: 'place-login',
      component: () => import('../views/Auth/Login.vue'),
      meta: { requiresAuth: false, guestOnly: true, hideNav: true }
    },
    {
      path: '/:place/register',
      name: 'place-register',
      component: () => import('../views/Auth/Register.vue'),
      meta: { requiresAuth: false, guestOnly: true, hideNav: true }
    },
    {
      path: '/:place/facilities',
      name: 'place-facilities',
      component: () => import('../views/Facilities/FacilitiesView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/:place/facilities/:id',
      name: 'place-facility-detail',
      component: () => import('../views/Facilities/FacilityDetailView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/:place/booking/:facilityId',
      name: 'place-booking',
      component: () => import('../views/Booking/BookingView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/:place/my-bookings',
      name: 'place-my-bookings',
      component: () => import('../views/Booking/MyBookingsView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/:place/booking-confirmation/:id',
      name: 'place-booking-confirmation',
      component: () => import('../views/Booking/BookingConfirmationView.vue'),
      meta: { requiresAuth: true }
    },
    // Legacy routes (redirect to kemasik for backward compatibility)
    {
      path: '/login',
      name: 'login',
      redirect: { name: 'kemasik-login' }
    },
    {
      path: '/register',
      name: 'register',
      redirect: { name: 'kemasik-register' }
    },
    {
      path: '/facilities',
      redirect: { name: 'kemasik-facilities' }
    },
    {
      path: '/my-bookings',
      redirect: { name: 'kemasik-my-bookings' }
    },
    // Kemasik Admin Routes
    {
      path: '/kemasik/admin',
      name: 'kemasik-admin',
      component: () => import('../views/Admin/Dashboard.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/kemasik/admin/facilities',
      name: 'kemasik-admin-facilities',
      component: () => import('../views/Admin/ManageFacilities.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/kemasik/admin/bookings',
      name: 'kemasik-admin-bookings',
      component: () => import('../views/Admin/ManageBookings.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/kemasik/admin/users',
      name: 'kemasik-admin-users',
      component: () => import('../views/Admin/ManageUsers.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/kemasik/admin/reports',
      name: 'kemasik-admin-reports',
      component: () => import('../views/Admin/Reports.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/kemasik/admin/categories',
      name: 'kemasik-admin-categories',
      component: () => import('../views/Admin/ManageCategories.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/kemasik/admin/admins',
      name: 'kemasik-admin-admins',
      component: () => import('../views/Admin/ManageAdmins.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    // Legacy admin routes (redirect to kemasik admin)
    {
      path: '/admin',
      redirect: { name: 'kemasik-admin' }
    },
    {
      path: '/admin/facilities',
      redirect: { name: 'kemasik-admin-facilities' }
    },
    {
      path: '/admin/bookings',
      redirect: { name: 'kemasik-admin-bookings' }
    },
    {
      path: '/admin/users',
      redirect: { name: 'kemasik-admin-users' }
    },
    {
      path: '/admin/reports',
      redirect: { name: 'kemasik-admin-reports' }
    },
    {
      path: '/admin/categories',
      redirect: { name: 'kemasik-admin-categories' }
    },
    {
      path: '/admin/admins',
      redirect: { name: 'kemasik-admin-admins' }
    }
    ,
    // Place-prefixed admin routes (allow place admins to manage their own place)
    {
      path: '/:place/admin',
      name: 'place-admin',
      component: () => import('../views/Admin/Dashboard.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/:place/admin/facilities',
      name: 'place-admin-facilities',
      component: () => import('../views/Admin/ManageFacilities.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/:place/admin/bookings',
      name: 'place-admin-bookings',
      component: () => import('../views/Admin/ManageBookings.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/:place/admin/users',
      name: 'place-admin-users',
      component: () => import('../views/Admin/ManageUsers.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/:place/admin/reports',
      name: 'place-admin-reports',
      component: () => import('../views/Admin/Reports.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/:place/admin/categories',
      name: 'place-admin-categories',
      component: () => import('../views/Admin/ManageCategories.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/:place/admin/admins',
      name: 'place-admin-admins',
      component: () => import('../views/Admin/ManageAdmins.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    }
  ]
})

// Navigation guard
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated
  const isAdmin = authStore.isAdmin
  const isPlaceAdmin = authStore.isPlaceAdmin

  // Redirect authenticated users away from guest-only pages
  if (to.meta.guestOnly && isAuthenticated) {
    // Admins go to admin dashboard, regular users go to home
    return next(isAdmin ? { name: 'kemasik-admin' } : { name: 'kemasik-home' })
  }

  // Prevent place admins from accessing MDHT/global admin pages
  // MDHT admin routes are the system/global admin panel; place admins should not use them.
  if (isAuthenticated && isPlaceAdmin && to.meta.requiresAdmin && to.path.startsWith('/kemasik')) {
    // Redirect place admin to their place home if available, otherwise landing
    const userPlace = authStore.userPlace
    if (userPlace) {
      const slug = userPlace.toLowerCase().replace(/\s+/g, '-')
      return next({ name: 'place-home', params: { place: slug } })
    }
    return next({ name: 'landing' })
  }

    // Previously we redirected admins away from regular user pages to the admin dashboard.
    // That prevented admins from accessing their own bookings. We no longer perform that redirect,
    // so admins can view regular authenticated pages like 'my-bookings'.

  // Check if route requires authentication
  if (to.meta.requiresAuth && !isAuthenticated) {
    return next({
      name: 'login',
      query: { redirect: to.fullPath }
    })
  }

  // Check if route requires admin
  if (to.meta.requiresAdmin && !isAdmin) {
    return next('/')
  }

  next()
})

export default router
