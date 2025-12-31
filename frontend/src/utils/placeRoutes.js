import { usePlaceStore } from '@/stores/place'

export default function usePlaceRoutes() {
  const placeStore = usePlaceStore()

  const getPlaceSlug = () => {
    const current = placeStore.placeInfo
    // prefer slug if available
    return current?.slug || current?.name?.toLowerCase()?.replace(/\s+/g, '-') || 'kemasik'
  }

  const prefixPath = (path) => {
    const slug = getPlaceSlug()
    if (!path) return `/${slug}`
    if (path.startsWith('/')) return `/${slug}${path}`
    return `/${slug}/${path}`
  }

  const bookingPath = (facilityId) => prefixPath(`/booking/${facilityId}`)
  const facilityDetailPath = (id) => prefixPath(`/facilities/${id}`)
  const loginPath = (redirect = '/') => {
    const slug = getPlaceSlug()
    const redirectUrl = encodeURIComponent(redirect)
    return `/${slug}/login?redirect=${redirectUrl}`
  }

  return {
    getPlaceSlug,
    prefixPath,
    bookingPath,
    facilityDetailPath,
    loginPath
  }
}
