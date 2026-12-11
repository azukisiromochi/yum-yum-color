<template>
  <div
    :class="colorClasses.bc"
    :style="colorVars"
    class="typography">
    <div class="typo-words">
      <span class="typo-thin">sweet</span>
      <span class="typo-small is-top">yum-yum</span>
      <span class="typo-bold">color</span>
      <span class="typo-small is-bottom">palette</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// A type specimen in the scheme's colours: the base colour fills the box, and
// the other colours are big overlapping words in one family at very different
// weights and sizes. It shows how the colours read as letters, not as a UI.
//
// Colour roles (as in the picture preview):
//   bc  background
//   c2  the big bold word
//   c3  the big thin word
//   c4  the two small words
const props = defineProps({
  colorCodes: {
    type: Object,
    default: () => ({ bc: '#eec900', c2: '#534aa0', c3: '#534aa0', c4: '#534aa0' })
  },
  colorClasses: {
    type: Object,
    default: () => ({ bc: 'c-is-Y', c2: 'c-is-V', c3: 'c-is-V', c4: 'c-is-V' })
  }
})

// The specimen's own face, with a thin and a heavy weight. Only this preview
// uses it, so the rest of the site keeps its fonts as they are.
useHead({
  link: [
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@200;800&display=swap'
    }
  ]
})

const colorVars = computed(() => ({
  '--typo-c2': props.colorCodes.c2,
  '--typo-c3': props.colorCodes.c3,
  '--typo-c4': props.colorCodes.c4
}))
</script>

<style scoped>
.typography {
  /* Type sizes follow the box width (cqi), so the specimen fits any column.
     Side by side it is as tall as the card; stacked it takes the picture
     frame's proportions (399 x 317). */
  container-type: inline-size;
  position: relative;
  width: 100%;
  height: 100%;
  aspect-ratio: 399 / 317;
  overflow: hidden;
  box-shadow: var(--shadow);
  font-family: 'Poppins', sans-serif;
  line-height: 1;
  text-align: left;

  /* Colours fade into each other when the hue or tone changes. */
  &,
  & * {
    transition:
      background-color 0.6s ease,
      color 0.6s ease;
  }
}

/* The words sit as one group in the middle of the box and overlap; the big
   ones run off the edges. */
.typo-words {
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  transform: translateY(-50%);
}

.typo-thin {
  display: block;
  margin-left: -2cqi;
  color: var(--typo-c3);
  font-size: 33cqi;
  font-weight: 200;
  letter-spacing: -0.02em;
  line-height: 0.9;
}

.typo-bold {
  position: relative;
  display: block;
  margin-top: -11cqi;
  margin-left: 9cqi;
  color: var(--typo-c2);
  font-size: 34cqi;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 0.85;
}

.typo-small {
  position: absolute;
  z-index: 1;
  color: var(--typo-c4);
  font-weight: 200;
  white-space: nowrap;

  &.is-top {
    top: 4cqi;
    right: 3cqi;
    font-size: 8cqi;
  }

  &.is-bottom {
    right: 2cqi;
    bottom: -6cqi;
    font-size: 13cqi;
  }
}

/* When this technique is picked, the words settle into place one by one. */
.is-active {
  & .typo-thin {
    animation: typo-in-left 0.7s ease both;
  }

  & .typo-bold {
    animation: typo-track 0.7s 0.1s ease both;
  }

  & .typo-small {
    animation: typo-fade 0.5s 0.4s ease both;
  }
}

@keyframes typo-in-left {
  from {
    opacity: 0;
    transform: translateX(-8%);
  }
}

@keyframes typo-track {
  from {
    opacity: 0;
    letter-spacing: 0.12em;
  }
}

@keyframes typo-fade {
  from {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .is-active * {
    animation: none !important;
  }
}
</style>
