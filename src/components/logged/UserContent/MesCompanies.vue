<template>
  <AppHeader />
  <div class="page">
    <div class="page-header">
      <div>
        <h2>Mes Companies</h2>
        <p>Gérez vos entreprises, membres et processus en un seul endroit.</p>
      </div>

      <button class="btn btn-danger" @click="removeAllCompanies" :disabled="companies.length === 0">
        Supprimer tout
      </button>
    </div>

    <div class="grid">
      <div class="card">
        <div class="card-head">
          <h3>Liste</h3>
        </div>
        <div v-if="companies.length === 0" class="empty">
          Aucune company trouvée.
        </div>
        <ul v-else class="company-list">
          <li v-for="(company, index) in companies" :key="company.id" :class="{ active: index === currentIndex }" @click="setActiveCompany(company, index)">
            <div class="company-meta">
              <p class="company-name">{{ company.name }}</p>
              <p class="company-sub">
                {{ company.sector || "Secteur non défini" }} •
                {{ company.subscription_name || "Sans abonnement" }}
              </p>
            </div>
            <div class="chevron">›</div>
          </li>
        </ul>
      </div>
      <div class="card">
        <div v-if="currentCompany" class="details">
          <div class="details-head">
            <div>
              <h3>{{ currentCompany.name }}</h3>
              <p class="muted">
                {{ currentCompany.sector || "Secteur non défini" }}
              </p>
            </div>
          </div>
          <div class="details-body">
            <div class="info-grid">
              <div class="info-box">
                <p class="label">Nom</p>
                <p class="value">{{ currentCompany.name }}</p>
              </div>
              <div class="info-box">
                <p class="label">Secteur</p>
                <p class="value">{{ currentCompany.sector || "—" }}</p>
              </div>
              <div class="info-box">
                <p class="label">Abonnement</p>
                <p class="value">{{ currentCompany.subscription_name || "—" }}</p>
              </div>
              <div class="info-box">
                <p class="label">ID</p>
                <p class="value">#{{ currentCompany.id }}</p>
              </div>
            </div>

            <div class="actions">
              <router-link :to="'/companies/members/' + currentCompany.id" class="btn btn-outline">
                Membres
              </router-link>
              <router-link :to="'/companies/members/create/' + currentCompany.id" class="btn btn-outline">
                Ajouter un membre
              </router-link>
              <router-link :to="'/companies/process/' + currentCompany.id" class="btn btn-outline">
                Voir les Processus
              </router-link>
              <a class="btn btn-danger" @click="removeCompany">
                Supprimer
              </a>
            </div>
          </div>
        </div>

        <div v-else class="empty-big">
          <h3>Sélectionnez une company</h3>
          <p>Cliquez sur une company à gauche pour voir ses détails.</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import AppHeader from "@/components/Nav/AppHeader.vue";
import CompanyService from "@/services/company.service";

export default {
  name: "MesCompanies",
  components: { AppHeader },
  data() {
    return {
      companies: [],
      currentCompany: null,
      currentIndex: -1
    };
  },
  methods: {
    retrieveCompanies() {
      CompanyService.getAll()
        .then(response => {
          this.companies = response.data;
          console.log(response.data);
        })
        .catch(e => {
          console.log(e);
        });
    },

    refreshList() {
      this.retrieveCompanies();
      this.currentCompany = null;
      this.currentIndex = -1;
    },

    setActiveCompany(company, index) {
      this.currentCompany = company;
      this.currentIndex = company ? index : -1;
    },

    removeCompany() {
      CompanyService.delete(this.currentCompany.id)
        .then(response => {
          console.log(response.data);
          this.refreshList();
        })
        .catch(e => {
          console.log(e);
        });
    },

    removeAllCompanies() {
      CompanyService.deleteAll()
        .then(response => {
          console.log(response.data);
          this.refreshList();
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
    this.retrieveCompanies();
  }
};
</script>
<style scoped>
.page {
  max-width: 1150px;
  margin: 35px auto;
  padding: 0 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 22px;
}

.page-header h2 {
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.3px;
}

.page-header p {
  margin-top: 6px;
  color: var(--gray);
  max-width: 520px;
  line-height: 1.4;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 18px;
  align-items: start;
}

.card {
  background: white;
  border-radius: 18px;
  padding: 18px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
  border: 1px solid rgba(0, 0, 0, 0.04);
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.card-head h3 {
  font-size: 16px;
  font-weight: 800;
}

.badge {
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  background: rgba(0, 0, 0, 0.06);
}

.company-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.company-list li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 16px;
  cursor: pointer;
  transition: 0.2s ease;
  border: 1px solid rgba(0, 0, 0, 0.05);
  background: rgba(255, 255, 255, 0.8);
}

.company-list li:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.06);
}

.company-list li.active {
  border: 1px solid rgba(0, 0, 0, 0.1);
  background: linear-gradient(135deg, var(--secondary), var(--soft));
}

.company-avatar {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 16px;
  color: white;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
}

.company-meta {
  flex: 1;
  min-width: 0;
}

.company-name {
  font-weight: 800;
  font-size: 14px;
  margin-bottom: 2px;
}

.company-sub {
  font-size: 12px;
  color: var(--gray);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chevron {
  font-size: 22px;
  opacity: 0.4;
  margin-left: 5px;
}

.details {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.details-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
}

.details-head h3 {
  font-size: 20px;
  font-weight: 900;
  letter-spacing: -0.3px;
}

.muted {
  margin-top: 4px;
  color: var(--gray);
  font-size: 13px;
}

.pill {
  padding: 8px 12px;
  border-radius: 999px;
  font-weight: 800;
  font-size: 12px;
  background: rgba(0, 0, 0, 0.06);
  white-space: nowrap;
}

.details-body {
  display: flex;
  flex-direction: column;
  gap: 18px;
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

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.empty {
  padding: 14px;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.03);
  color: var(--gray);
  font-weight: 600;
}

.empty-big {
  padding: 35px 10px;
  text-align: center;
}

.empty-big h3 {
  font-size: 18px;
  font-weight: 900;
  margin-bottom: 6px;
}

.empty-big p {
  color: var(--gray);
  font-weight: 500;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 950px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .page-header {
    flex-direction: column;
    align-items: stretch;
  }

  .page-header button {
    width: 100%;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>