import { defineStore } from 'pinia'

export const usePlaceStore = defineStore('place', {
  state: () => ({
    currentPlace: localStorage.getItem('currentPlace') || null,
    places: [
      {
        name: 'Kemasik',
        slug: 'kemasik',
        pbt: 'SCC Kemasik',
        abbreviation: 'SCC',
        color: '#FF8C00',
        phone: '+60 9-000 0000',
        email: 'info@kemasik.example',
        address: 'Kemasik, Terengganu',
        website: 'https://kemasik.example',
        facebook: 'https://www.facebook.com/kemasik',
        instagram: 'https://www.instagram.com/kemasik'
      }
    ]
  }),

  getters: {
    placeInfo: (state) => {
      return state.places.find(d => d.name === state.currentPlace) || state.places[0]
    },
    placeName: (state) => state.currentPlace,
    placeAbbreviation: (state) => {
      const place = state.places.find(d => d.name === state.currentPlace)
      return place ? place.abbreviation : 'SCC'
    },
    placeColor: (state) => {
      const place = state.places.find(d => d.name === state.currentPlace)
      return place ? place.color : '#FF8C00'
    },
    pbtName: (state) => {
      const place = state.places.find(d => d.name === state.currentPlace)
      return place ? place.pbt : 'SCC Kemasik'
    },
    placePhone: (state) => {
      const place = state.places.find(d => d.name === state.currentPlace)
      return place ? place.phone : '+60 9-000 0000'
    },
    placeEmail: (state) => {
      const place = state.places.find(d => d.name === state.currentPlace)
      return place ? place.email : 'info@kemasik.example'
    },
    placeAddress: (state) => {
      const place = state.places.find(d => d.name === state.currentPlace)
      return place ? place.address : 'Kemasik, Terengganu'
    },
    placeWebsite: (state) => {
      const place = state.places.find(d => d.name === state.currentPlace)
      return place ? place.website : 'https://kemasik.example'
    },
    placeFacebook: (state) => {
      const place = state.places.find(d => d.name === state.currentPlace)
      return place ? place.facebook : 'https://www.facebook.com/kemasik'
    },
    placeInstagram: (state) => {
      const place = state.places.find(d => d.name === state.currentPlace)
      return place ? place.instagram : 'https://www.instagram.com/kemasik'
    }
  },

  actions: {
    setPlace(placeName) {
      this.currentPlace = placeName
      localStorage.setItem('currentPlace', placeName)
    },

    setPlaceBySlug(slug) {
      const place = this.places.find(d => d.slug === slug)
      if (place) {
        this.setPlace(place.name)
      }
    },

    clearPlace() {
      this.currentPlace = null
      localStorage.removeItem('currentPlace')
    }
  }
})
