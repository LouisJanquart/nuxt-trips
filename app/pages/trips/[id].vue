<script setup>
const route = useRoute()
const id = route.params.id
const { data } = await useFetch(`https://ingrwf12.cepegra-frontend.xyz/cockpit1/api/content/item/citytrips/${id}`)
const items = data.value
</script>

<template>
  <div>
  <h1>{{ items['name'] }}</h1>
  <img :src="items['image']" alt="">
  <p>{{ items['description'] }}</p>
  </div>
</template>