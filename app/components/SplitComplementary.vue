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
        <div class="card">
          <header
            :class="cIs[0]"
            class="card-header">
            <p
              :class="cIs[0]"
              class="card-header-title">
              yum-yum COLOR
            </p>
            <a class="delete is-medium"/>
          </header>
          <div class="card-content">
            <div class="media">
              <div class="media-left">
                <figure class="image is-48x48">
                  <img
                    :src="transparentImage"
                    :class="cIs[1]"
                    class="is-rounded"
                    alt>
                </figure>
              </div>
              <div class="media-content">
                <p class="title is-4">Azuki Siromochi</p>
                <p class="subtitle is-6">@azukisiromochi</p>
              </div>
            </div>
            <div class="content has-text-left">
              <p>
                "Yum-yum COLOR" is a web service that can intuitively select color combinations. Using the Japanese color system PCCS.
                <a>#color</a> <a>#css</a>
              </p>
              <div class="field is-grouped is-grouped-multiline">
                <div class="control">
                  <div class="tags has-addons">
                    <span
                      :class="cIs[2]"
                      class="tag">color</span>
                    <a class="tag is-delete"/>
                  </div>
                </div>
                <div class="control">
                  <div class="tags has-addons">
                    <span
                      :class="cIs[2]"
                      class="tag">HTML</span>
                    <a class="tag is-delete"/>
                  </div>
                </div>
                <div class="control">
                  <div class="tags has-addons">
                    <span
                      :class="cIs[2]"
                      class="tag">CSS</span>
                    <a class="tag is-delete"/>
                  </div>
                </div>
                <div class="control">
                  <div class="tags has-addons">
                    <span
                      :class="cIs[2]"
                      class="tag">Web Design</span>
                    <a class="tag is-delete"/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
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
import Typography from '~/components/Typography.vue'
import PictureFrame from '~/components/Picture.vue'

const { cIs, code, tIsX, colorCodes, colorClasses } = useColorScheme('splitComplementary')
const copyColorCode = useCopyColorCode()
const transparentImage = '/transparent.png'
</script>
