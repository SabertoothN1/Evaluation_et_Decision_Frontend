<template>
  <div id="app">
    <component :is="layoutComponent"/>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from "vuex";
import LandingPage from "@/components/Auth/LandingPage.vue";
import DashBoard from "@/components/logged/DashBoard.vue";

const store = useStore();
const layoutComponent = computed(() => {
  if (store.state.auth.loggedIn) {
    return DashBoard; 
  }
  else {
    return LandingPage;
  }
});
</script>
