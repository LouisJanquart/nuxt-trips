import { defineStore } from "pinia";

export const useTripsStore = defineStore("trips", {
  state: () => ({
    trips: [],
  }),
  getters: {
    allTrips: (state) => state.trips,
    oneTrip: (id) => state.trips[id],
  },
  actions: {
    async loadTrips() {
      const { data } = await useFetch(
        "https://ingrwf12.cepegra-frontend.xyz/cockpit1/api/content/items/citytrips"
      );
      this.trips = data.value;
      console.log(this.trips[0]);
    },
  },
});
