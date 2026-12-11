<template>
  <div id="color-scheme-container">
    <div class="tile box">
      <div class="color-scheme-radio">
        <input
          id="cs--dyad"
          v-model="colorScheme"
          type="radio"
          value="dyad">
        <label for="cs--dyad">Dyad</label>
        <input
          id="cs--triad"
          v-model="colorScheme"
          type="radio"
          value="triad">
        <label for="cs--triad">Triad</label>
        <input
          id="cs--split-comp"
          v-model="colorScheme"
          type="radio"
          value="split-comp">
        <label for="cs--split-comp">Split-complementary</label>
        <input
          id="cs--analogous"
          v-model="colorScheme"
          type="radio"
          value="analogous">
        <label for="cs--analogous">Analogous</label>
        <input
          id="cs--tetrad"
          v-model="colorScheme"
          type="radio"
          value="tetrad">
        <label for="cs--tetrad">Tetrad</label>
      </div>
    </div>
    <!-- All five sit in the same grid area and share its rows, so the tallest
         description, colour codes and previews set the heights and the page
         doesn't jump when the technique changes. -->
    <div class="techniques">
      <component
        :is="t.component"
        v-for="t in TECHNIQUES"
        :key="t.value"
        :class="{ 'is-active': colorScheme === t.value }"
        :inert="colorScheme !== t.value"/>
    </div>
    <div class="tile box">
      <div class="color-scheme-radio">
        <input
          id="cs2--dyad"
          v-model="colorScheme"
          type="radio"
          value="dyad">
        <label for="cs2--dyad">Dyad</label>
        <input
          id="cs2--triad"
          v-model="colorScheme"
          type="radio"
          value="triad">
        <label for="cs2--triad">Triad</label>
        <input
          id="cs2--split-comp"
          v-model="colorScheme"
          type="radio"
          value="split-comp">
        <label for="cs2--split-comp">Split-complementary</label>
        <input
          id="cs2--analogous"
          v-model="colorScheme"
          type="radio"
          value="analogous">
        <label for="cs2--analogous">Analogous</label>
        <input
          id="cs2--tetrad"
          v-model="colorScheme"
          type="radio"
          value="tetrad">
        <label for="cs2--tetrad">Tetrad</label>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Dyad from '~/components/Dyad.vue'
import Triad from '~/components/Triad.vue'
import SplitComplementary from '~/components/SplitComplementary.vue'
import Analogous from '~/components/Analogous.vue'
import Tetrad from '~/components/Tetrad.vue'

const TECHNIQUES = [
  { value: 'dyad', component: Dyad },
  { value: 'triad', component: Triad },
  { value: 'split-comp', component: SplitComplementary },
  { value: 'analogous', component: Analogous },
  { value: 'tetrad', component: Tetrad }
]

const colorScheme = ref('dyad')
</script>

<style scoped>
.techniques {
  display: grid;
  grid-template-rows: auto auto auto;

  /* Each technique spans the same three rows (description, colour codes,
     previews) through a subgrid, so every row is as tall as the tallest of
     the five and nothing below moves when the technique changes. */
  & > * {
    display: grid;
    grid-row: 1 / span 3;
    grid-column: 1;
    grid-template-rows: subgrid;
    visibility: hidden;
  }

  & > .is-active {
    visibility: visible;
  }
}

.is-dyad,
.is-triad,
.is-split-complementary,
.is-analogous,
.is-tetrad {
  margin: 20px;

  & :deep(.column) {
    margin-bottom: 10px;
  }

  & :deep(.color-scheme) {
    font-family: 'Slabo 27px' !important;
    cursor: url('/color-palette.png') 16 16, pointer;
    margin-top: 10px;
    margin-bottom: 30px;
  }

  /* App screen, typography and picture frame: three boxes of the same width,
     side by side on wide screens and stacked on phones and tablets. Each
     keeps its own height. */
  & :deep(.previews) {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
    align-items: start;
    justify-items: center;
    margin-top: 0.75rem;
  }

  & :deep(.preview) {
    width: 100%;
    max-width: 360px;
  }

  & :deep(.hero .title),
  & :deep(.hero .subtitle) {
    font-family: 'Slabo 27px' !important;
    color: var(--grey-light);
  }
}

/* Phones and tablets (up to 1023px): the previews stack in one column. The
   description is hidden here and the colour codes stack, so only the chosen
   technique takes space; reserving room for four codes would leave a gap. */
@media screen and (max-width: 1023px) {
  .techniques {
    & > * {
      display: none;
    }

    & > .is-active {
      display: grid;
    }

    & :deep(.previews) {
      grid-template-columns: minmax(0, 1fr);
    }
  }
}

/* radio style */
.tile.box {
  background: transparent;
}

.color-scheme-radio {
  width: 100%;
  margin: 1em auto;

  & input[type='radio'] {
    position: absolute;
    z-index: -1;
    opacity: 0;
  }

  & label {
    position: relative;
    display: inline-block;
    margin: 1% 2%;
    padding-right: 10px;
    padding-left: 35px;
    cursor: pointer;

    &::before {
      position: absolute;
      z-index: -1;
      top: 0;
      left: 0;
      display: block;
      width: 24px;
      height: 24px;
      content: ' ';
      border: 2px solid var(--grey-dark);
      border-radius: 4px;
    }
  }

  & input[type='radio'] + label::before {
    border-radius: 18px;
  }

  & input[type='radio']:checked + label {
    padding-left: 10px;
    color: var(--white);

    &::before {
      top: 0;
      width: 100%;
      height: 100%;
      background: var(--grey-dark);
    }
  }

  /* Transition */
  & label,
  & label::before {
    transition: 0.25s all ease;
  }
}
</style>
