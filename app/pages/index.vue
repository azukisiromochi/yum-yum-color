<template>
  <div>
    <nav
      class="navbar has-shadow is-spaced">
      <div class="navbar-brand">
        <a href="https://yumyumcolor.com">
          <img
            :src="logoIcon"
            class="logo"
            alt="yum-yum COLOR">
        </a>
      </div>
      <div class="navbar-end">
        <div class="navbar-item">
          <span class="icon">
            <a
              target="_blank"
              rel="noopener"
              aria-label="Twitter"
              href="http://twitter.com/share?url=https://yumyumcolor.com&text=Check%20out%20yum-yum%20COLOR%20that%20creates%20neat%20color%20schemes!&hashtags=yumyumcolor"
              onclick="window.open(this.href, 'tweetwindow', 'width=500, height=400, personalbar=0, toolbar=0, scrollbars=1, sizable=1'); return false;">
              <Fa :icon="faTwitter" />
            </a>
          </span>
        </div>
        <div class="navbar-item">
          <span class="icon">
            <a
              target="_blank"
              rel="noopener"
              aria-label="GitHub"
              href="https://github.com/azukisiromochi/yum-yum-color">
              <Fa :icon="faGithubAlt" />
            </a>
          </span>
        </div>
      </div>
    </nav>
    <div class="container">
      <section class="section">
        <div class="columns">
          <div class="column"><HueCircle /></div>
          <div class="column"><ColorTone /></div>
        </div>
      </section>
      <section class="section">
        <ColorScheme />
      </section>
    </div>
    <footer class="footer">
      <div class="columns">
        <div class="column">
          <div class="content has-text-centered">
            <p>Designed & Developed By <a
              target="_blank"
              rel="noopener"
              href="https://twitter.com/azukisiromochi">@azukisiromochi</a></p>
            <p><a
              target="_blank"
              rel="noopener"
              href="https://www.buymeacoffee.com/azukisiromochi"><img
                src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png"
                alt="Buy Me A Coffee"
                height="50"
                width="178"></a></p>
          </div>
        </div>
        <div class="column">
          <div class="content has-text-centered">
            <p>©yum-yum COLOR<br>Images: LittleDream</p>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { FontAwesomeIcon as Fa } from '@fortawesome/vue-fontawesome'
import { faTwitter, faGithubAlt } from '@fortawesome/free-brands-svg-icons'
import HueCircle from '~/components/HueCircle.vue'
import ColorTone from '~/components/ColorTone.vue'
import ColorScheme from '~/components/ColorScheme.vue'

useHead({
  link: [
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css?family=Slabo+27px&display=swap'
    },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css?family=Rock+Salt&display=swap'
    }
  ]
})

const logoIcon = '/logo.png'
</script>

<style scoped>
a {
  color: var(--grey-light);

  &:hover {
    color: var(--grey);
  }
}

.container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  -webkit-tap-highlight-color: transparent;

  & section {
    width: 100%;
  }
}

.logo {
  height: 80px;
}

.icon {
  align-items: center;
  display: inline-flex;
  justify-content: center;
  cursor: pointer;
  font-size: 2.5rem;
  height: 3.5rem;
  width: 3.5rem;
}

.footer {
  font-family: 'Slabo 27px' !important;
  color: var(--grey-dark);

  & a {
    color: var(--grey-dark);

    &:hover {
      color: var(--grey-light);
    }
  }
}

/* Phones and tablets (up to 1023px): logo and icons centred in one row. */
@media screen and (max-width: 1023px) {
  .navbar {
    display: flex;
    justify-content: center;
    padding: 10px;
  }

  .navbar-end {
    display: flex;
  }

  .navbar-brand,
  .navbar-end {
    margin: auto 10px;
  }
}
</style>
