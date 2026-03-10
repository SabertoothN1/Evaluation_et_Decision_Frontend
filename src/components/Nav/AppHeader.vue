<template>
  <header class="app-header">
    <div class="logo">
      <router-link to="/">ProcessFlow</router-link>
    </div>

    <nav class="nav-links">
      <router-link to="/dashboard">Profile</router-link>

      <details v-if="isGlobalAdmin">
        <summary>SuperAdmin</summary>
        <div class="dropdown">
          <router-link to="/createsub">Créer un abonnement</router-link>
          <router-link to="/listeSub">Liste des abonnements</router-link>
          <router-link to="/userslist">Liste des utilisateurs</router-link>
        </div>
      </details>

      <details>
        <summary>Dashboard</summary>
        <div class="dropdown">
          <router-link to="/mycompaniescreate">Créer une companie</router-link>
          <router-link to="/mycompanieslist">Mes companies</router-link>
        </div>
      </details>
    </nav>

    <div class="header-actions">
      <button class="btn btn-outline" @click="logout">logout</button>
    </div>
  </header>
</template>

<script>
export default {
  name: "AppHeader",
  methods: {
    logout() {
      this.$store.dispatch("auth/logout");
      this.$router.push("/login");
    },
  },
  computed: {
    isGlobalAdmin() {
      var isGAd = false;
      if (this.$store.state.auth.user && this.$store.state.auth.user.user) {
        if (this.$store.state.auth.user.user.is_Global_Admin === true) {
          isGAd = true;
        } else {
          isGAd = false;
        }
      } else {
          isGAd = false;
      }
      return isGAd;
    }
  }
};
</script>

<style scoped>
.app-header {
  background: white;
  padding: 16px 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #eee;
}

.logo a {
  font-weight: 800;
  font-size: 22px;
  color: var(--primary);
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 22px;
  align-items: center;
}

.nav-links a {
  text-decoration: none;
  color: var(--dark);
  font-weight: 600;
  transition: 0.2s;
}

.nav-links a:hover {
  color: var(--primary);
}

details {
  position: relative;
}

summary {
  cursor: pointer;
  font-weight: 700;
  list-style: none;
}

summary::-webkit-details-marker {
  display: none;
}

.dropdown {
  position: absolute;
  top: 36px;
  left: 0;
  background: white;
  border-radius: 14px;
  padding: 12px;
  min-width: 240px;
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 1000;
}

.dropdown a {
  padding: 10px 12px;
  border-radius: 10px;
  font-weight: 600;
}

.dropdown a:hover {
  background: var(--light);
}

.header-actions {
  display: flex;
  gap: 10px;
}

@media (max-width: 900px) {
  .app-header {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }

  .nav-links {
    flex-wrap: wrap;
    gap: 12px;
  }

  .dropdown {
    position: relative;
    top: 10px;
  }
}
</style>
