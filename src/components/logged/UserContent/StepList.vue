<template>
<AppHeader />
<div class="content-app">
  <div class="content">
    <div class="list-section">
      <h4>Étapes</h4>

      <div class="actions">
        <a class="btn btn-primary" @click="toggleForm">
          Créer
        </a>

        <a class="btn btn-outline" @click="removeAllSteps">
          Supprimer Tout
        </a>
      </div>

      <ul class="content-list">
        <li  v-for="(step, index) in steps"  :key="index" :class="{ active: index === currentIndex }" @click="setActiveStep(step, index)">
          {{ step.name }}
        </li>
      </ul>
    </div>

    <div class="details-section">
      <div v-if="currentStep">
        <h4>Détails Étape</h4>

        <div class="detail-row">
          <label>Titre:</label> {{ currentStep.name }}
        </div>

        <div class="detail-row">
          <label>Description:</label> {{ currentStep.description || "—" }}
        </div>

        <div class="detail-row">
          <label>Ordre:</label> {{ currentStep.order_index }}
        </div>

        <div class="actions">
          <a class="btn btn-outline" @click="removeStep">
            Delete
          </a>
          <router-link class="btn btn-primary" :to="`/steps/${currentStep.id}/criteria`">Critères</router-link>
          <router-link class="btn btn-primary" :to="`/steps/${currentStep.id}/choices`">Choix</router-link>
          <router-link class="btn btn-danger" :to="`/steps/${currentStep.id}/evaluate`">Évaluer</router-link>
        </div>
      </div>
      <div v-else>
        <p>Cliquer sur une étape...</p>
      </div>
      <div v-if="showForm" class="form-box">
        <h4>Ajouter une étape</h4>

        <Form class="register-form" @submit="createStep" :validation-schema="schema">
          <div class="form-group">
            <label for="name">Titre</label>
            <Field name="name" type="text" required />
            <ErrorMessage name="name" class="error-feedback" />
          </div>
          <div class="form-group">
            <label for="description">Description</label>
            <Field name="description" type="text" />
          </div>
          <div class="form-group">
            <label for="order_index">Ordre</label>
            <Field name="order_index" type="number" required />
            <ErrorMessage name="order_index" class="error-feedback" />
          </div>
          <button type="submit" class="btn btn-primary register-btn">
            Ajouter
          </button>
        </Form>

        <p v-if="envoi">{{ message }}</p>
      </div>
    </div>
  </div>
</div>
</template>

<script>
import AppHeader from "@/components/Nav/AppHeader.vue";
import StepService from "@/services/step.service";
import { Form, Field, ErrorMessage } from "vee-validate";
import * as yup from "yup";

export default {
  name: "StepList",
  components: {
    Form,
    Field,
    ErrorMessage,
    AppHeader
  },
  data() {
    const schema = yup.object().shape({
      name: yup.string().required("Titre requis!"),
      description: yup.string(),
      order_index: yup.number().typeError("Ordre doit être un nombre").required("Ordre requis"),
    });

    return {
      process_id: null,
      steps: [],
      currentStep: null,
      currentIndex: -1,

      showForm: false,
      envoi: false,
      message: "",
      schema,
    };
  },
  methods: {
    toggleForm() {
      this.showForm = !this.showForm;
      this.envoi = false;
      this.message = "";
    },

    retrieveSteps() {
      StepService.getAll(this.process_id)
        .then((response) => {
          this.steps = response.data;
        })
        .catch((e) => console.log(e));
    },

    refreshList() {
      this.retrieveSteps();
      this.currentStep = null;
      this.currentIndex = -1;
    },

    setActiveStep(step, index) {
      this.currentStep = step;
      this.currentIndex = step ? index : -1;
    },

    createStep(values) {
      this.envoi = false;
      this.message = "";

      StepService.create(this.process_id, values)
        .then((response) => {
          this.message = response.data.message || "Étape ajoutée !";
          this.envoi = true;
          this.showForm = false;
          this.refreshList();
        })
        .catch((e) => {
          console.log(e);
          this.message = e.response?.data?.message || "Erreur lors de l'ajout";
          this.envoi = true;
        });
    },

    removeStep() {
      StepService.delete(this.currentStep.id)
        .then(() => this.refreshList())
        .catch((e) => console.log(e));
    },

    removeAllSteps() {
      StepService.deleteAll(this.process_id)
        .then(() => this.refreshList())
        .catch((e) => console.log(e));
    },
    
    logout(){
      this.$store.dispatch("auth/logout");
    }
  },

  mounted() {
    this.process_id = this.$route.params.process_id;
    this.retrieveSteps();
  },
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
.actions {
  display: flex;
  gap: 12px;
  margin-bottom: 15px;
  flex-wrap: wrap;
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
.detail-row {
  margin-bottom: 10px;
}
.detail-row label {
  font-weight: 600;
  margin-right: 5px;
}
.form-box {
  margin-top: 25px;
  padding: 20px;
  border-radius: 16px;
  border: 1px solid #eee;
  background: white;
  box-shadow: 0 10px 25px rgba(0,0,0,0.04);
}
.register-form {
  display: flex;
  flex-direction: column;
}
.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
}
.form-group label {
  margin-bottom: 5px;
  font-weight: 500;
}
.form-group input {
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  outline: none;
}
.register-btn {
  width: 160px;
}
@media (max-width: 900px) {
  .content {
    grid-template-columns: 1fr;
  }
}
</style>
