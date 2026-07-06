<script setup>
import { useTripsStore } from "@/stores/trips";
import { ref, computed } from "vue";

const tripsStore = useTripsStore();
tripsStore.loadTrips();

const country = ref("");

const countries = computed(() => {
  return [...new Set(tripsStore.allTrips.map(trip => trip.country))];
});

const filteredTrips = computed(() => {
  if (!country.value) return tripsStore.allTrips;
  return tripsStore.allTrips.filter(trip => trip.country === country.value);
});
</script>

<template>
  <h1>Home</h1>

  <label>
    Pays :
    <select v-model="country">
      <option value="">Tous les pays</option>
      <option v-for="c in countries" :key="c" :value="c">{{ c }}</option>
    </select>
  </label>

  <div class="trips">
    <trip v-for="trip in filteredTrips"
    :key="trip._id"
    :id="trip._id"
    :name="trip.name"
    :country="trip.country"
    :image="trip.image"
    :rating="trip.rating"/>
  </div>
</template>

<style scoped>
.trips {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
  padding: 1rem;
}
</style>