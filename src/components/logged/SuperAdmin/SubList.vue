<template>
  <AppHeader />
  <div class="content-app">
    <div class="content">
      <div class="list-section">
        <h4>Liste des Abonnements</h4>
        <ul class="content-list">
          <li
            v-for="(subscription, index) in subscriptions"
            :key="index"
            :class="{ active: index === currentIndex }"
            @click="setActiveSub(subscription, index)"
          >
            {{ subscription.name }}
          </li>
        </ul>

      </div>
      <div class="details-section">
        <div v-if="currentSub">
          <h4>Company</h4>
          <div class="detail-row">
            <label>Nom:</label> {{ currentSub.name }}
          </div>
          <div class="detail-row">
            <label>description:</label> {{ currentSub.description }}
          </div>
          <div class="detail-row">
            <label>Prix:</label> {{ currentSub.price }}
          </div>
          <div class="detail-row">
            <label>Nombre maximale de procedure:</label> {{ currentSub.max_processes }}
          </div>
          <div class="detail-row">
            <label>Nombre max d'utilisateurs par procedure:</label> {{ currentSub.max_users_per_process }}
          </div>
          <div class="detail-row">
            <label>Nombre d'etape max par procedure:</label> {{ currentSub.max_steps_per_process }}
          </div>
          <div class="detail-row">
            <label>Nombre de critères max par étapes:</label> {{ currentSub.max_criteria_per_step }}
          </div>
          <div class="detail-row">
            <label>Nombre de choix max par étapes:</label> {{ currentSub.max_choices_per_step }}
          </div>
        </div>
        <div v-else>
          <p>Cliquer sur un Abonnement...</p>
        </div>
      </div>

    </div>

  </div>
</template>
<script>
import AppHeader from "@/components/Nav/AppHeader.vue";
import SubService from "@/services/subscription.service";

export default {
  name: "SubList",
  components: { AppHeader},
  data() {
    return {
      subscriptions: [],
      currentSub: null,
      currentIndex: -1
    };
  },
  methods: {
    retrieveSubs() {
      SubService.getAllSub()
        .then(response => {
          this.subscriptions = response.data;
          console.log(response.data);
        })
        .catch(e => {
          console.log(e);
        });
    },

    refreshList() {
      this.retrieveSubs();
      this.currentSub = null;
      this.currentIndex = -1;
    },

    setActiveSub(subscription, index) {
      this.currentSub = subscription;
      this.currentIndex = subscription ? index : -1;
    }
  },
  mounted() {
    this.retrieveSubs();
  }
};
</script>

<style scoped>
.content-app {
  max-width: 1100px;
  margin: 40px auto;
  padding: 0 20px;
}
.content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}
.list-section h4 {
  margin-bottom: 15px;
}

.content-list {
  list-style: none;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 20px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.05);
}

.content-list li {
  padding: 12px 20px;
  cursor: pointer;
  border-bottom: 1px solid #eee;
  transition: 0.2s;
}

.content-list li:last-child {
  border-bottom: none;
}

.content-list li:hover {
  background: var(--light);
}

.content-list li.active {
  background: var(--secondary);
  color: white;
  font-weight: 600;
}

.details-section h4 {
  margin-bottom: 15px;
}

.detail-row {
  margin-bottom: 10px;
}

.detail-row label {
  font-weight: 600;
  margin-right: 5px;
}

@media (max-width: 900px) {
  .content {
    grid-template-columns: 1fr;
  }
}
</style>
