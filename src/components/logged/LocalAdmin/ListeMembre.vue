<template>
<AppHeader />
<section class="user-list">
  <h2>Liste des utilisateurs</h2>
  <ul class="users" v-if="currentMembre">
    <li class="user-item">
      <button  class="btn btn-outline" @click="removeUser">
                Supprimer le membre sélectionné
      </button>
      <a href="" class="btn btn-primary btn-sm">Voir</a>
    </li>
  </ul>
  <ul class="users">
    <li class="user-item" :class="{ active: index == currentIndex }" v-for="(user, index) in membres" :key="index" @click="setActiveUser(user, index)" >
      <div class="user-info">
        <span class="user-lastname">{{ user.lastname }}</span>
        <span class="user-email">{{ user.email }}</span>
      </div>
    </li>
  </ul>
</section>
</template>
<script>
import AppHeader from "@/components/Nav/AppHeader.vue";
import MembreService from "@/services/membre.service";

export default {
  name: "ListeMembre",
  components: { AppHeader},
  data() {
    return {
      membres: [],
      currentMembre: null,
      message: ''
    };
  },
  methods: {
    retrieveMembres(id) {
      MembreService.getAllMembre(id)
        .then(response => {
            this.membres = response.data;
            console.log(response.data);
        })
        .catch(e => {
            console.log(e);
      });
    },
    setActiveUser(user, index) {
      this.currentMembre = user;
      this.currentIndex = user ? index : -1;
    },
    deleteMembre() {
      MembreService.deleteMembre(this.currentMembre.id)
        .then(response => {
          console.log(response.data);
          this.message = response.data.message;
        })
        .catch(e => {
          console.log(e);
        });
    },
    logout(){
      this.$store.dispatch("auth/logout");
    }
  },
  mounted() {
    this.message = '';
    this.retrieveMembres(this.$route.params.id);
  }
};
</script>