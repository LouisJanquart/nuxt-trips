<script setup>
import { computed } from "vue";

const props = defineProps({
  value: { 
    type: Number,
    default: 0
  },
  max: { 
    type: Number, 
    default: 5 
  },
});

const filled = computed(() =>
  props.value
);
</script>

<template>
  <div class="rating"
       role="img" :aria-label="`${filled} sur ${max}`">
    <span
      v-for="i in max"
      :key="i"
      class="star"
      :class="{ filled: i <= filled }"
    >
    ★
    </span>
  </div>
</template>

<style scoped>
.rating {
  display: flex;
}
.star {
  color: #ddd;
}
.star.filled {
  color: #f5a623;
}
</style>
