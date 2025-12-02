<template> 
  <div>
    <nav-bar v-if="!hideLayout" />
    <router-view />
    <footer-layout v-if="!hideLayout" />
  </div>
</template>

<script>
import NavBar from "./layout/NavBar.vue";
import FooterLayout  from "./layout/FooterLayout.vue";

export default {
  name: "App",
  computed: {
    hideLayout() {
      const hiddenRoutes = ["/login", "/signup"];
      return hiddenRoutes.some((path) => this.$route.path.startsWith(path));
    },
  },
  components: {
    NavBar,
    FooterLayout
  }
}
</script>

<style scoped></style>
