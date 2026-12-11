<template>
  <div
    :class="colorClasses.bc"
    :style="colorVars"
    class="typography">
    <p class="typo-copy">
      <span class="typo-what">What</span>
      <span class="typo-color">color</span>
      <span class="typo-represents">represents</span>
      <span class="typo-you"><span>you</span></span>
      <span class="typo-today">today?</span>
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// A type specimen in the scheme's colours. The frame's question, "What color
// represents you today?", is set one word to a line, each word in its own
// weight, size and colour on the base colour, and one word on a colour block
// that the words around it overlap a little.
//
// Colour roles (as in the picture preview):
//   bc  background, and the text on the colour block
//   c2  "color" and "today?"
//   c3  "represents"
//   c4  "What", and the block behind "you"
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
  '--typo-bc': props.colorCodes.bc,
  '--typo-c2': props.colorCodes.c2,
  '--typo-c3': props.colorCodes.c3,
  '--typo-c4': props.colorCodes.c4
}))
</script>

<style scoped>
.typography {
  /* Type sizes follow the box width (cqi), so the specimen fits any column. */
  container-type: inline-size;
  width: 100%;
  overflow: hidden;
  box-shadow: var(--shadow);
  font-family: 'Poppins', sans-serif;
  text-align: left;

  /* Colours fade into each other when the hue or tone changes. */
  &,
  & * {
    transition:
      background-color 0.6s ease,
      color 0.6s ease;
  }
}

/* One word to a line, stepping between left and right. */
.typo-copy {
  display: flex;
  flex-direction: column;
  padding: 8cqi 8cqi 9cqi;
  line-height: 1;

  & > span {
    display: block;
  }
}

.typo-what {
  color: var(--typo-c4);
  font-size: 6cqi;
  font-weight: 800;
  letter-spacing: 0.4em;
  text-transform: uppercase;
}

.typo-color {
  margin-top: 1cqi;
  color: var(--typo-c2);
  font-size: 27cqi;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 0.95;
}

.typo-represents {
  /* In front of the "you" block, so it stays readable where they overlap. */
  position: relative;
  z-index: 1;
  align-self: flex-end;
  color: var(--typo-c3);
  font-size: 12cqi;
  font-weight: 200;
  letter-spacing: 0.02em;
}

.typo-you {
  align-self: flex-start;
  /* The block tucks up under "represents", and "today?" leans on it. */
  margin-top: -2cqi;

  & > span {
    display: inline-block;
    padding: 1cqi 4cqi 0;
    background-color: var(--typo-c4);
    color: var(--typo-bc);
    font-size: 17cqi;
    font-weight: 800;
    transform: rotate(-3deg);
  }
}

.typo-today {
  position: relative;
  z-index: 1;
  align-self: flex-end;
  margin-top: -7cqi;
  margin-right: 4cqi;
  color: var(--typo-c2);
  font-family: 'Rock Salt', cursive;
  font-size: 9cqi;
}

/* When this technique is picked, the words come in one after another, from
   the side they lean to. */
.is-active {
  & .typo-copy > span {
    animation: typo-from-left 0.5s ease both;
  }

  & .typo-represents,
  & .typo-today {
    animation-name: typo-from-right;
  }

  & .typo-color {
    animation-delay: 0.08s;
  }

  & .typo-represents {
    animation-delay: 0.16s;
  }

  & .typo-you {
    animation-delay: 0.24s;
  }

  & .typo-today {
    animation-delay: 0.32s;
  }
}

@keyframes typo-from-left {
  from {
    opacity: 0;
    transform: translateX(-10%);
  }
}

@keyframes typo-from-right {
  from {
    opacity: 0;
    transform: translateX(10%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .is-active * {
    animation: none !important;
  }
}
</style>
