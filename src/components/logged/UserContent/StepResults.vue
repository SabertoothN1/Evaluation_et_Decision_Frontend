<template>
  <AppHeader />
  <div class="content-app">
    <h2 class="page-title">Résultats</h2>
    <p class="subtitle">Step #{{ step_id }}</p>
    <div v-if="winner" class="winner-card">
      <h3>Meilleur choix</h3>
      <p class="winner-name">{{ winner.choice.name }}</p>
      <p class="winner-score">Score total : {{ winner.score }}</p>
    </div>
    <div v-if="loading" class="loading">
      Chargement...
    </div>
    <div v-if="!loading && choixScore.length > 0" class="table-card">
      <h3>Classement</h3>
      <table class="results-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Choix</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in choixScore" :key="row.choice.id">
            <td>{{ index + 1 }}</td>
            <td>{{ row.choice.name }}</td>
            <td class="total">{{ row.score }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="actions">
      <router-link class="btn btn-primary" :to="`/steps/${step_id}/evaluate`">
        Ajouter des évaluations
      </router-link>
      <router-link class="btn btn-outline" to="/dashboard">
        Retour
      </router-link>
    </div>
  </div>
</template>

<script>
import AppHeader from "@/components/Nav/AppHeader.vue";
import ChoiceService from "@/services/choice.service";
import EvaluationService from "@/services/evaluation.service";

export default {
  name: "StepResults",
  components: { AppHeader },
  data() {
    return {
      step_id: this.$route.params.step_id,
      loading: true,
      choices: [],
      evaluations: [],
      choixScore: [],
      winner: null,
    };
  },
  methods: {
    async fetchData() {
      const [choicesRes, evalsRes] = await Promise.all([
        ChoiceService.getAll(this.step_id),
        EvaluationService.getAll(this.step_id),
      ]);

      this.choices = choicesRes.data;
      this.evaluations = evalsRes.data;
    },
    CalculScores() {
      this.choixScore = this.choices.map((choice) => {
        const evals = this.evaluations.filter((e) => e.choice_id === choice.id);
        const total = evals.reduce((sum, ev) => sum + Number(ev.score), 0);
        return {
          choice,
          score: total,
        };
      });
      this.choixScore.sort((a, b) => b.score - a.score);
      if (this.choixScore.length > 0) {
        this.winner = this.choixScore[0];
      }
      else {
        this.winner = null
      }
    },
  },
  async mounted() {
    this.loading = true;
    try {
      await this.fetchData();
      this.CalculScores();
    } catch (e) {
      console.log(e);
    } finally {
      this.loading = false;
    }
  },
};
</script>

<style scoped>
.content-app {
  max-width: 1100px;
  margin: 40px auto;
  padding: 0 20px;
}

.page-title {
  font-size: 34px;
  margin-bottom: 6px;
}
.subtitle {
  color: var(--gray);
  margin-bottom: 30px;
}

.winner-card {
  background: white;
  border-radius: 18px;
  padding: 25px;
  margin-bottom: 30px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.06);
  border: 2px solid rgba(0, 0, 0, 0.05);
}

.winner-card h3 {
  margin-bottom: 10px;
  font-size: 22px;
}

.winner-name {
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 8px;
}

.winner-score {
  font-size: 18px;
  color: var(--gray);
}

.table-card {
  background: white;
  border-radius: 18px;
  padding: 25px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.06);
}

.table-card h3 {
  margin-bottom: 15px;
  font-size: 20px;
}

.results-table {
  width: 100%;
  border-collapse: collapse;
}

.results-table th,
.results-table td {
  text-align: left;
  padding: 14px;
  border-bottom: 1px solid #eee;
}

.results-table th {
  font-weight: 700;
  color: var(--gray);
}

.total {
  font-weight: 800;
  font-size: 18px;
}

.details-box {
  background: #fafafa;
  border-radius: 14px;
  padding: 20px;
  margin-top: 10px;
}

.details-box h4 {
  margin-bottom: 15px;
}

.criteria-line {
  display: grid;
  grid-template-columns: 1fr 120px 1fr;
  gap: 15px;
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}

.criteria-line:last-child {
  border-bottom: none;
}

.criteria-name {
  font-weight: 600;
}

.max {
  font-weight: 500;
  color: var(--gray);
  margin-left: 6px;
}

.criteria-score {
  font-weight: 800;
  text-align: center;
}

.criteria-comment {
  color: var(--gray);
  font-size: 14px;
}

.actions {
  margin-top: 30px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.loading,
.empty {
  padding: 20px;
  color: var(--gray);
  font-weight: 600;
}

@media (max-width: 900px) {
  .criteria-line {
    grid-template-columns: 1fr;
  }
  .criteria-score {
    text-align: left;
  }
}
</style>
