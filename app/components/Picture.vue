<template>
  <div class="picture-container">
    <div class="frame"><img
      :src="frameImage"
      alt="picture frame"></div>
    <div class="picture">
      <component
        :is="motifComponent"
        :color-codes="colorCodes"/>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import MotifOriginal from '~/components/motifs/MotifOriginal.vue'
import MotifDishes from '~/components/motifs/MotifDishes.vue'
import MotifSweets from '~/components/motifs/MotifSweets.vue'

// The picture in the frame. Which motif is shown comes from useFrameMotif():
// it changes each time a technique is picked. Every motif is an SVG with the
// same viewBox and the same four colour roles (bc, c2, c3, c4).
defineProps({
  colorCodes: {
    type: Object,
    default: () => ({
      bc: '#eec900',
      c2: '#534aa0',
      c3: '#534aa0',
      c4: '#534aa0'
    })
  }
})

const MOTIF_COMPONENTS = {
  original: MotifOriginal,
  dishes: MotifDishes,
  sweets: MotifSweets
}

const { motif } = useFrameMotif()
const motifComponent = computed(() => MOTIF_COMPONENTS[motif.value])
const frameImage = '/picture-frame.jpeg'
</script>

<style scoped>
/* The frame scales with the preview box; the picture sits inside the frame's
   opening, in proportion (the frame image is 399 x 317). */
.picture-container {
  position: relative;
  width: 100%;
}

.frame {
  pointer-events: none;

  & img {
    display: block;
    width: 100%;
  }
}

.picture {
  position: absolute;
  top: 13.5%;
  left: 10.75%;
  width: 78%;

  & :deep(.motif) {
    display: block;
    width: 100%;
  }

  & :deep(.motif *) {
    transition: fill 0.6s ease, stroke 0.6s ease;
  }
}
</style>
