<template>
<AppHeader />
<div class="page">
    <div class="page-header">
      <router-link :to="'/companies/process/create/' + company_id" class="btn btn-primary">
        Créer
      </router-link>
      <button class="btn btn-danger" @click="removeAllProcesses" :disabled="processes.length === 0">
        Supprimer tout
      </button>
    </div>
    <div class="grid">
      <div class="card">
        <div class="card-head">
          <h3>Liste</h3>
        </div>
        <div v-if="processes.length === 0" class="empty">
          Aucune processus trouvé
        </div>
        <ul v-else class="company-list">
          <li v-for="(process, index) in processes" :key="index" :class="{ active: index === currentIndex }" @click="setActiveProcess(process, index)">
            <div class="company-meta">
              <p class="company-name">{{ process.name }}</p>
            </div>
            <div class="chevron">›</div>
          </li>
        </ul>
      </div>
      <div class="card">
        <div v-if="currentProcess" class="details">
          <div class="details-head">
            <div>
              <h3>{{ currentProcess.name }}</h3>
            </div>
          </div>
          <div class="details-body">
            <div class="info-grid">
              <div class="info-box">
                <p class="label">Nom</p>
                <p class="value">{{ currentProcess.name }}</p>
              </div>
              <div class="info-box">
                <p class="label">Description</p>
                <p class="value">{{ currentProcess.description || "—" }}</p>
              </div>
              <div class="info-box">
                <p class="label">Créé par</p>
                <p class="value">{{ currentProcess.creator_email || "—" }}</p>
              </div>
            </div>

            <div class="actions">
              <button class="btn btn-primary" @click="removeProcess">
                Delete
              </button>
              <router-link :to="'/processes/' + currentProcess.id + '/steps'" class="btn btn-outline">
                Voir les Étapes
              </router-link>
            </div>
          </div>
        </div>

        <div v-else class="empty-big">
          <h3>Cliquer sur un processus...</h3>
        </div>
      </div>
    </div>
</div>
</template>

<script>
import AppHeader from "@/components/Nav/AppHeader.vue";
import ProcessService from "@/services/process.service";

export default {
  name: "ProcessList",
  components: { AppHeader},
  data() {
    return {
      company_id: null,
      processes: [],
      currentProcess: null,
      currentIndex: -1,
    };
  },
  methods: {
    retrieveProcesses() {
      ProcessService.getAllByCompany(this.company_id)
        .then((response) => {
          this.processes = response.data;
        })
        .catch((e) => console.log(e));
    },

    refreshList() {
      this.retrieveProcesses();
      this.currentProcess = null;
      this.currentIndex = -1;
    },

    setActiveProcess(process, index) {
      this.currentProcess = process;
      this.currentIndex = process ? index : -1;
    },

    removeProcess() {
      ProcessService.delete(this.currentProcess.id)
        .then(() => this.refreshList())
        .catch((e) => console.log(e));
    },

    removeAllProcesses() {
      ProcessService.deleteAllByCompany(this.company_id)
        .then(() => this.refreshList())
        .catch((e) => console.log(e));
    },
  },

  mounted() {
    this.company_id = this.$route.params.company_id;
    this.retrieveProcesses();
  },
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