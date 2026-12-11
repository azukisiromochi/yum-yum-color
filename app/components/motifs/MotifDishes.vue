<template>
  <!-- 器と布: a mug, a cake on a plate and a spoon on a striped cloth.
       Simple flat placeholder art drawn in code; swap in final art here. -->
  <svg
    class="motif"
    viewBox="0 0 1014.875 747.297">
    <!-- Moved up a little so the picture sits in the middle of the frame. -->
    <g transform="translate(0 -70)">
      <!-- Cloth (bc) with a striped hem (c4) -->
      <g transform="rotate(-5 510 565)">
        <rect
          :style="fill.bc"
          x="110"
          y="420"
          width="800"
          height="290"
          rx="28"/>
        <g :style="fill.c4">
          <rect
            x="140"
            y="455"
            width="740"
            height="16"/>
          <rect
            x="140"
            y="484"
            width="740"
            height="7"/>
          <rect
            x="140"
            y="642"
            width="740"
            height="7"/>
          <rect
            x="140"
            y="662"
            width="740"
            height="16"/>
        </g>
      </g>

      <!-- Shadows -->
      <g class="shade">
        <ellipse
          cx="340"
          cy="548"
          rx="205"
          ry="40"/>
        <ellipse
          cx="705"
          cy="505"
          rx="125"
          ry="22"/>
      </g>

      <!-- Plate (c3) -->
      <ellipse
        :style="fill.c3"
        cx="330"
        cy="525"
        rx="210"
        ry="72"/>
      <ellipse
        class="light"
        cx="330"
        cy="518"
        rx="150"
        ry="46"/>

      <!-- Cake slice (c2) with icing (c4) and a cherry (c3) -->
      <path
        :style="fill.c2"
        d="M230 525 L430 525 L430 425 L230 470 Z"/>
      <path
        class="light"
        d="M230 500 L430 500 L430 484 L230 490 Z"/>
      <path
        :style="fill.c4"
        d="M226 474 L434 427 L434 410 L226 457 Z"/>
      <circle
        :style="fill.c3"
        cx="398"
        cy="400"
        r="20"/>
      <path
        :style="stroke.c4"
        class="line"
        d="M400 382 C404 362 416 352 430 348"/>

      <!-- Spoon (c4) -->
      <g
        :style="fill.c4"
        transform="rotate(-14 560 620)">
        <ellipse
          cx="520"
          cy="620"
          rx="40"
          ry="22"/>
        <rect
          x="552"
          y="612"
          width="190"
          height="16"
          rx="8"/>
      </g>

      <!-- Mug (c2) with a band (c3) and steam (c3) -->
      <path
        :style="stroke.c2"
        class="handle"
        d="M795 315 C875 315 875 445 795 445"/>
      <rect
        :style="fill.c2"
        x="600"
        y="265"
        width="200"
        height="235"
        rx="32"/>
      <rect
        :style="fill.c3"
        x="600"
        y="320"
        width="200"
        height="36"/>
      <rect
        class="light"
        x="628"
        y="290"
        width="18"
        height="180"
        rx="9"/>
      <g
        :style="stroke.c3"
        class="line steam">
        <path d="M660 235 C638 205 688 185 662 150"/>
        <path d="M715 240 C693 210 743 190 717 155"/>
        <path d="M770 235 C748 205 798 185 772 150"/>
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
const stroke = computed(() =>
  Object.fromEntries(ROLES.map(r => [r, { stroke: props.colorCodes[r] }]))
)
</script>

<style scoped>
.shade {
  fill: rgba(10, 10, 10, 0.12);
}

.light {
  fill: rgba(255, 255, 255, 0.35);
}

.line {
  fill: none;
  stroke-linecap: round;
  stroke-width: 10;
}

.steam {
  stroke-width: 12;
  opacity: 0.8;
}

.handle {
  fill: none;
  stroke-width: 34;
}
</style>
