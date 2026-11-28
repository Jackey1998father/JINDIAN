<template>
  <SiteAtmosphere />
  <Header />
  <main id="main" tabindex="-1"><RouterView /></main>
  <Footer />
</template>
<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import SiteAtmosphere from './components/SiteAtmosphere.vue'
</script>
