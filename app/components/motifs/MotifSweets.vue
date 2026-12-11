<template>
  <!-- お菓子: a stack of macarons on a cake stand, with candies around it.
       Simple flat placeholder art drawn in code; swap in final art here. -->
  <svg
    class="motif"
    viewBox="0 0 1014.875 747.297">
    <!-- Centred in the frame and enlarged a little. -->
    <g transform="translate(507 373) scale(1.15) translate(-530 -486)">
      <!-- Shadows -->
      <g class="shade">
        <ellipse
          cx="440"
          cy="712"
          rx="170"
          ry="20"/>
        <ellipse
          cx="840"
          cy="655"
          rx="110"
          ry="16"/>
        <ellipse
          cx="185"
          cy="680"
          rx="80"
          ry="12"/>
      </g>

      <!-- Cake stand (bc) -->
      <g :style="fill.bc">
        <ellipse
          cx="440"
          cy="690"
          rx="130"
          ry="26"/>
        <rect
          x="410"
          y="600"
          width="60"
          height="92"/>
        <ellipse
          cx="440"
          cy="590"
          rx="300"
          ry="52"/>
      </g>
      <ellipse
        class="light"
        cx="440"
        cy="582"
        rx="250"
        ry="34"/>

      <!-- Macarons, bottom to top -->
      <g
        v-for="m in macarons"
        :key="m.y"
        :transform="`translate(440 ${m.y}) scale(${m.scale})`">
        <rect
          :style="fill[m.shell]"
          x="-118"
          y="8"
          width="236"
          height="44"
          rx="22"/>
        <rect
          :style="fill[m.cream]"
          x="-104"
          y="-8"
          width="208"
          height="22"
          rx="11"/>
        <rect
          :style="fill[m.shell]"
          x="-124"
          y="-62"
          width="248"
          height="58"
          rx="29"/>
        <rect
          class="light"
          x="-90"
          y="-50"
          width="80"
          height="14"
          rx="7"/>
      </g>

      <!-- Wrapped candy (c2, ends c4) -->
      <g transform="rotate(-18 830 360)">
        <path
          :style="fill.c4"
          d="M770 360 L715 322 L722 398 Z M890 360 L945 322 L938 398 Z"/>
        <ellipse
          :style="fill.c2"
          cx="830"
          cy="360"
          rx="66"
          ry="44"/>
        <rect
          :style="fill.c3"
          x="814"
          y="317"
          width="16"
          height="86"/>
        <ellipse
          class="light"
          cx="805"
          cy="340"
          rx="22"
          ry="10"/>
      </g>

      <!-- Round candies -->
      <g
        v-for="d in drops"
        :key="d.cx">
        <circle
          :style="fill[d.role]"
          :cx="d.cx"
          :cy="d.cy"
          :r="d.r"/>
        <circle
          class="light"
          :cx="d.cx - d.r * 0.35"
          :cy="d.cy - d.r * 0.35"
          :r="d.r * 0.28"/>
      </g>
    </g>
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  colorCodes: { type: Object, required: true }
})

const ROLES = ['bc', 'c2', 'c3', 'c4']
const fill = computed(() =>
  Object.fromEntries(ROLES.map(r => [r, { fill: props.colorCodes[r] }]))
)

const macarons = [
  { y: 500, scale: 1, shell: 'c2', cream: 'c4' },
  { y: 390, scale: 0.92, shell: 'c3', cream: 'c2' },
  { y: 288, scale: 0.84, shell: 'c4', cream: 'c3' }
]

const drops = [
  { cx: 800, cy: 600, r: 38, role: 'c3' },
  { cx: 880, cy: 630, r: 30, role: 'c2' },
  { cx: 760, cy: 650, r: 24, role: 'c4' },
  { cx: 160, cy: 650, r: 34, role: 'c4' },
  { cx: 220, cy: 670, r: 22, role: 'c2' },
  { cx: 120, cy: 520, r: 20, role: 'c3' }
]
</script>

<style scoped>
.shade {
  fill: rgba(10, 10, 10, 0.12);
}

.light {
  fill: rgba(255, 255, 255, 0.35);
}
</style>
