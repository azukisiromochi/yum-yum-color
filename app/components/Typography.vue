<template>
  <div
    :style="colorVars"
    class="typography">
    <header
      :class="colorClasses.bc"
      class="typo-header">
      <span class="typo-logo">yum-yum COLOR</span>
      <span class="typo-nav">
        <span>Home</span>
        <span>About</span>
      </span>
    </header>
    <div class="typo-main">
      <p class="typo-kicker">Today's palette</p>
      <h3 class="typo-heading">Colors that taste good</h3>
      <p class="typo-body">
        Pick a hue and a tone, then see how the scheme reads on a real screen:
        headings, body text, <a class="typo-link">links</a> and buttons.
      </p>
      <div class="typo-actions">
        <span
          :class="colorClasses.c2"
          class="typo-button">Get started</span>
        <span class="typo-button is-outlined">Learn more</span>
      </div>
    </div>
    <footer
      :class="colorClasses.c4"
      class="typo-footer">© yum-yum COLOR</footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// A small "text screen" in the scheme's colours: a header bar, a heading, body
// text, a link and buttons, so you can see how the colours read as text and
// where the header meets the main area.
//
// Colour roles (as in the picture preview):
//   bc  header bar         c2  heading and main button
//   c3  accents (kicker, header line, link, outlined button)
//   c4  footer bar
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

const colorVars = computed(() => ({
  '--typo-c2': props.colorCodes.c2,
  '--typo-c3': props.colorCodes.c3
}))
</script>

<style scoped>
.typography {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  text-align: left;
  background-color: var(--white);
  box-shadow: var(--shadow);
  color: var(--grey-dark);

  /* Colours fade into each other when the hue or tone changes. */
  & * {
    transition:
      background-color 0.6s ease,
      color 0.6s ease,
      border-color 0.6s ease,
      text-decoration-color 0.6s ease;
  }
}

/* Header and main area meet at a line in the accent colour. */
.typo-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-bottom: 5px solid var(--typo-c3);
}

.typo-logo {
  font-family: 'Rock Salt', cursive;
  font-size: 0.85rem;
  white-space: nowrap;
}

.typo-nav {
  display: flex;
  gap: 0.6rem;
  font-size: 0.8rem;
  opacity: 0.85;
}

.typo-main {
  flex: 1;
  padding: 1rem 1rem 1.25rem;
}

.typo-kicker {
  margin-bottom: 0.25rem;
  color: var(--typo-c3);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.typo-heading {
  margin-bottom: 0.5rem;
  color: var(--typo-c2);
  font-family: 'Slabo 27px', serif;
  font-size: 1.6rem;
  line-height: 1.15;
}

.typo-body {
  margin-bottom: 1rem;
  font-size: 0.9rem;
  line-height: 1.5;
}

.typo-link {
  color: var(--typo-c3);
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}

.typo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.typo-button {
  display: inline-block;
  padding: 0.35rem 0.9rem;
  border: 2px solid transparent;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;

  &.is-outlined {
    border-color: var(--typo-c3);
    color: var(--typo-c3);
  }
}

.typo-footer {
  padding: 0.4rem 1rem;
  font-size: 0.75rem;
}

/* When this technique is picked, the text rises in, one line after another. */
.is-active .typo-main > * {
  animation: typo-rise 0.5s ease both;

  &:nth-child(2) {
    animation-delay: 0.08s;
  }

  &:nth-child(3) {
    animation-delay: 0.16s;
  }

  &:nth-child(4) {
    animation-delay: 0.24s;
  }
}

@keyframes typo-rise {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}
</style>
