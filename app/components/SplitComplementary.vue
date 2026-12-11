<template>
  <div class="is-split-complementary">
    <section class="hero is-hidden-touch">
      <div class="hero-body">
        <div class="container has-text-left">
          <h1 class="title">
            Split-complementary
          </h1>
          <h2 class="subtitle">
            The Split-complementary color scheme uses one base color and two secondary colors.
            Instead of using a complementary color, two colors placed symetrically around it on the hue circle are used.
          </h2>
        </div>
      </div>
    </section>
    <div
      :class="tIsX"
      class="columns color-scheme">
      <div
        :class="cIs[0]"
        class="column is-6"
        @click="copyColorCode(code[0])">{{ code[0] }}</div>
      <div
        :class="cIs[1]"
        class="column"
        @click="copyColorCode(code[1])">{{ code[1] }}</div>
      <div
        :class="cIs[2]"
        class="column"
        @click="copyColorCode(code[2])">{{ code[2] }}</div>
    </div>
    <div
      :class="tIsX"
      class="previews">
      <div class="preview">
        <ScreenPreview
          :color-codes="colorCodes"
          :color-classes="colorClasses"/>
      </div>
      <div class="preview">
        <Typography
          :color-codes="colorCodes"
          :color-classes="colorClasses"/>
      </div>
      <div class="preview is-frame">
        <PictureFrame :color-codes="colorCodes"/>
      </div>
    </div>
  </div>
</template>

<script setup>
import ScreenPreview from '~/components/ScreenPreview.vue'
import Typography from '~/components/Typography.vue'
import PictureFrame from '~/components/Picture.vue'

const { cIs, code, tIsX, colorCodes, colorClasses } = useColorScheme('splitComplementary')
const copyColorCode = useCopyColorCode()
</script>
