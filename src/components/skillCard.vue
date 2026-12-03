<template>
  <div class="p-4 md:p-10 md:mx-4 rounded-lg bg-background-2">
    <img :src="imgSrc" style="aspect-ratio: 1" class="md:px-2">
    <div class="text-sm md:text-lg lg:text-xl font-bold text-info-1 text-center mt-2 overflow-scroll line-clamp-1">
      {{ title }}
    </div>
  </div>
</template>

<script setup>

defineProps(['title', 'imgSrc'])

</script>