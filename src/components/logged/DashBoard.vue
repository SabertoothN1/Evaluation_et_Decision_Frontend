<template>
  <AppHeader />
  <div class="page">
    <div class="page-header">
      <div>
        <h2>Mon Profil</h2>
        <p>Vos informations personnelles</p>
      </div>
    </div>
    <div v-if="currentUser" class="card">
      <div class="card-top">
        <div class="identity">
          <div class="identity-text">
            <h3>{{ currentUser.firstname }} {{ currentUser.lastname }}</h3>
            <p>{{ currentUser.email }}</p>
          </div>
        </div>
        <div class="tag">
          Compte actif
        </div>
      </div>
      <div class="divider"></div>
      <div class="info-grid">
        <div class="info-box">
          <p class="label">Prénoms</p>
          <p class="value">{{ currentUser.firstname }}</p>
        </div>
        <div class="info-box">
          <p class="label">Nom</p>
          <p class="value">{{ currentUser.lastname }}</p>
        </div>
        <div class="info-box">
          <p class="label">Téléphone</p>
          <p class="value">{{ currentUser.phone }}</p>
        </div>
        <div class="info-box">
          <p class="label">Email</p>
          <p class="value">{{ currentUser.email }}</p>
        </div>
      </div>
    </div>
    <div v-else class="empty">
      <h3>Aucun utilisateur</h3>
      <p>Impossible de charger votre profil.</p>
    </div>
  </div>
</template>
<script>
import AppHeader from "@/components/Nav/AppHeader.vue";
import UserService from "@/services/user.service";
export default {
  name: 'DashBoard',
  components: { AppHeader },
  data() {
    return {
      currentUser: null
    };
  },
  methods: {
    getCurrentUser() {
      UserService.getCurrentUser()
        .then(response => {
          this.currentUser = response.data.current_user;
          console.log(response.data);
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
    this.getCurrentUser();
  }
};
</script>
<style scoped>
.page {
  max-width: 950px;
  margin: 35px auto;
  padding: 0 20px;
}

.page-header {
  margin-bottom: 18px;
}

.page-header h2 {
  font-size: 26px;
  font-weight: 900;
  letter-spacing: -0.3px;
}

.page-header p {
  margin-top: 6px;
  color: var(--gray);
  font-weight: 500;
}

.card {
  background: white;
  border-radius: 18px;
  padding: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 15px;
}

.identity {
  display: flex;
  align-items: center;
  gap: 14px;
}

.initials {
  width: 52px;
  height: 52px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  font-weight: 900;
  font-size: 16px;
  color: white;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
}

.identity-text h3 {
  font-size: 18px;
  font-weight: 900;
  letter-spacing: -0.2px;
}

.identity-text p {
  margin-top: 4px;
  color: var(--gray);
  font-size: 13px;
  font-weight: 600;
}

.tag {
  padding: 8px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 800;
  background: rgba(0, 0, 0, 0.06);
  white-space: nowrap;
}

.divider {
  height: 1px;
  background: rgba(0, 0, 0, 0.06);
  margin: 18px 0;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.info-box {
  background: rgba(0, 0, 0, 0.03);
  border-radius: 16px;
  padding: 14px;
  border: 1px solid rgba(0, 0, 0, 0.04);
}

.label {
  font-size: 12px;
  color: var(--gray);
  margin-bottom: 6px;
  font-weight: 700;
}

.value {
  font-weight: 900;
  font-size: 14px;
  letter-spacing: -0.2px;
}

.empty {
  background: white;
  border-radius: 18px;
  padding: 35px 18px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.empty h3 {
  font-size: 18px;
  font-weight: 900;
  margin-bottom: 6px;
}

.empty p {
  color: var(--gray);
  font-weight: 500;
}

@media (max-width: 850px) {
  .info-grid {
    grid-template-columns: 1fr;
  }

  .card-top {
    flex-direction: column;
    align-items: stretch;
  }

  .tag {
    width: fit-content;
  }
}
</style>