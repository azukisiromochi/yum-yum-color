<template>
  <div id="hue-circle-container">
    <canvas id="hue-circle"/>
    <div id="fork"><img
      :src="forkImg"
      alt="fork"></div>
    <div
      id="cover"
      @click="clickHueCircle"/>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, watch } from 'vue'
import anime from 'animejs'
import { useColorToneStore, HUES } from '~/stores/colorTone'

const store = useColorToneStore()
const forkImg = '/fork.png'
let lastRotate = 0

// Same width as the CSS media query below.
const NARROW_SCREEN = '(max-width: 1023px)'
let narrowScreen = null
const redraw = () => makeHueCircle(Object.values(store.colors))

onBeforeUnmount(() => {
  narrowScreen?.removeEventListener('change', redraw)
})

onMounted(() => {
  watch(
    () => store.colors,
    colors => makeHueCircle(Object.values(colors))
  )
  makeHueCircle(Object.values(store.colors))

  // The circle is smaller on narrow screens (see the CSS below). The canvas
  // takes its size from the container, so draw it again when that changes.
  narrowScreen = window.matchMedia(NARROW_SCREEN)
  narrowScreen.addEventListener('change', redraw)

  anime({
    targets: '#fork',
    delay: 500,
    duration: 5000,
    rotate: [180, 0]
  })
})

function makeHueCircle(colors) {
  const container = document.getElementById('hue-circle-container')
  const canvas = document.getElementById('hue-circle')
  canvas.width = container.clientWidth
  canvas.height = container.clientHeight

  const x = canvas.width / 2
  const y = canvas.height / 2
  const radius = x < y ? x : y

  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  let angle = 255
  for (let i = 0; i < 12; i++) {
    fill(ctx, x, y, radius, angle, angle + 30, colors[i])
    angle += 30
  }

  fill(ctx, x, y, radius / 2, 0, 360, '#FFFFFF')
}

function fill(ctx, x, y, radius, startAngle, endAngle, colorCode) {
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.arc(x, y, radius, toRadian(startAngle), toRadian(endAngle))
  ctx.fillStyle = colorCode
  ctx.fill()
}

function clickHueCircle(e) {
  const canvas = document.getElementById('hue-circle')
  const x = canvas.width / 2
  const y = canvas.height / 2
  const radius = x < y ? x : y

  const distance = calDistance(x, y, e.layerX, e.layerY)
  const degree = calDegree(x, y, e.layerX, e.layerY)

  if (radius / 2 < distance && distance < radius) {
    const colorName = selectedColor(degree)
    const src = lastRotate
    if (colorName) {
      store.select(colorName)
      const rotate = calRotate(src)
      anime({
        targets: '#fork',
        duration: 5000,
        rotate: rotate
      })
      lastRotate = rotate
    }
  }
}

function selectedColor(degree) {
  const check = degree < 255 ? degree + 360 : degree
  let angle = 255
  for (let i = 0; i < 12; i++) {
    if (angle <= check && check < angle + 30) {
      return HUES[i]
    }
    angle += 30
  }
  return null
}

function calDistance(x, y, x2, y2) {
  return Math.sqrt((x2 - x) * (x2 - x) + (y2 - y) * (y2 - y))
}

function calDegree(x, y, x2, y2) {
  return toDegree(Math.atan2(y2 - y, x2 - x))
}

function toRadian(degree) {
  return (degree * Math.PI) / 180
}

function toDegree(radian) {
  const degree = (radian * 180) / Math.PI
  return degree > 0 ? degree : degree + 360
}

function calRotate(src) {
  const magnification = parseInt(Math.abs(src / 360))
  const _src =
    src > 360 ? src - 360 * magnification : src < 0 ? src + 360 * (magnification + 1) : src
  const diff = store.degree - _src
  let rotate = src
  if (diff > 180) {
    rotate += diff - 360
  } else if (diff < 0 && diff < -180) {
    rotate += diff + 360
  } else {
    rotate += diff
  }
  return rotate
}
</script>

<style>
#hue-circle-container {
  position: relative;
  width: 420px;
  height: 420px;
  margin: auto;

  & #fork {
    position: absolute;
    pointer-events: none;
    top: 0;
    left: 0;
    width: 420px;
    height: 420px;
    margin: auto;
  }

  & #cover {
    position: absolute;
    top: 0;
    left: 0;
    width: 420px;
    height: 420px;
    margin: auto;
  }

}

/* Phones and tablets (up to 1023px): a smaller circle. */
@media screen and (max-width: 1023px) {
  #hue-circle-container {
    display: flex;
    width: 325px;
    height: 325px;

    & #fork,
    & #cover {
      width: 325px;
      height: 325px;
    }
  }
}
</style>
