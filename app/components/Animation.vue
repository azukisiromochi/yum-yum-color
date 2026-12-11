<template>
  <div
    ref="container"
    :style="bcStyle"
    class="animation-container">
    <div
      :style="c3Style"
      class="slider"/>
    <div
      :style="c4Style"
      class="bar"/>
    <div
      :style="bcStyle"
      class="bar-presser"/>
    <div
      :style="c2Style"
      class="ball"/>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import anime from 'animejs'

const props = defineProps({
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

const container = ref(null)
const bcStyle = computed(() => ({ background: props.colorCodes.bc }))
const c2Style = computed(() => ({ background: props.colorCodes.c2 }))
const c3Style = computed(() => ({
  'border-top': '98px solid ' + props.colorCodes.bc,
  'border-right': '98px solid ' + props.colorCodes.c3,
  'border-bottom': '98px solid ' + props.colorCodes.c3,
  'border-left': '98px solid ' + props.colorCodes.bc
}))
const c4Style = computed(() => ({ background: props.colorCodes.c4 }))

let timelines = []

onMounted(() => {
  const el = container.value
  const ball = anime
    .timeline({
      targets: el.querySelector('.ball'),
      loop: true,
      duration: 2000
    })
    .add({
      translateX: [250, 205],
      translateY: 1,
      easing: 'easeInOutQuad'
    })
    .add({
      translateX: [205, 1],
      translateY: [1, 205],
      duration: 1500,
      easing: 'easeInOutQuad'
    })
    .add({
      translateX: 1,
      translateY: [205, 250],
      duration: 500
    })
    .add({
      translateX: [1, 250],
      translateY: [250, 250],
      easing: 'easeInOutQuad'
    })
    .add({
      translateX: 250,
      translateY: 1,
      easing: 'easeInOutQuad'
    })

  const barPresser = anime
    .timeline({
      targets: el.querySelector('.bar-presser'),
      loop: true,
      duration: 4000
    })
    .add({
      height: {
        value: 248,
        delay: 1500,
        duration: 1000,
        easing: 'easeInOutSine'
      }
    })
    .add({
      height: {
        value: 0,
        delay: 3550,
        duration: 1950,
        easing: 'easeInOutSine'
      }
    })

  timelines = [ball, barPresser]
})

onBeforeUnmount(() => {
  timelines.forEach(timeline => timeline.pause())
})
</script>

<style lang="scss" scoped>
.animation-container {
  position: relative;
  width: 300px;
  height: 300px;
  margin: auto;

  div {
    position: absolute;
  }
}
.ball {
  width: 48px;
  height: 48px;
  margin: 1px;
  border-radius: 24px;
}
.bar {
  left: 248px;
  top: 50px;
  width: 48px;
  height: 248px;
  margin: 1px;
}
.bar-presser {
  left: 248px;
  top: 50px;
  width: 48px;
  height: 0px;
  margin: 1px;
}
.slider {
  width: 0;
  height: 0;
  left: 50px;
  top: 51px;
}
</style>
