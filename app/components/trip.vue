<script setup>
const props = defineProps({
  id: String,
  name: String,
  country: String,
  image: String,
  rating: Number
});
</script>

<template>
  <NuxtLink :to="`/trips/${props.id}`">
    <div class="trip" :id="props.id">
      <img :class="props.image" :src="props.image">
      <h2>{{ props.name }}</h2>
      <p>{{ props.country }}</p>
      <ratings :value="props.rating" />
    </div>
  </NuxtLink>
</template>

<style scoped>
a:has(.trip) {
  text-decoration: none;
  color: black;
}

.trip {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-block-end: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-sizing: border-box;
  overflow: hidden;
}

.trip img {
  inline-size: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
.trip h2, .trip p, .trip .rating {
  padding-inline: 1rem;
}
</style>