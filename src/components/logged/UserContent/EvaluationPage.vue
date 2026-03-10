<template>
  <AppHeader />

  <section class="register-page">
    <div class="register-container" style="grid-template-columns: 1fr">
      <div class="register-right">
        <div class="register-header">
          <h2>Évaluer une étape</h2>
          <p>Step #{{ step_id }}</p>
        </div>

        <Form @submit="sendEval" :validation-schema="schema">
          <div class="form-group">
            <label>Critère</label>
            <Field as="select" name="criteria_id" id="selection">
              <option value="" disabled>-- Choisir un critère --</option>
              <option v-for="c in criteria" :key="c.id" :value="c.id">
                {{ c.name }} (max {{ c.max_score }})
              </option>
            </Field>
            <ErrorMessage name="criteria_id" class="error-feedback" />
          </div>

          <div class="form-group">
            <label>Choix</label>
            <Field as="select" name="choice_id" id="selection">
              <option value="" disabled>-- Choisir un choix --</option>
              <option v-for="ch in choices" :key="ch.id" :value="ch.id">
                {{ ch.name }}
              </option>
            </Field>
            <ErrorMessage name="choice_id" class="error-feedback" />
          </div>

          <div class="form-group">
            <label>Score</label>
            <Field name="score" type="number" step="0.1" />
            <ErrorMessage name="score" class="error-feedback" />
          </div>

          <div class="form-group">
            <label>Commentaire</label>
            <Field name="comment" type="text" />
          </div>

          <button type="submit" class="btn btn-primary register-btn">
            Envoyer l’évaluation
          </button>
        </Form>

        <p v-if="message" class="msg">{{ message }}</p>
      </div>
    </div>
  </section>
</template>

<script>
import AppHeader from "@/components/Nav/AppHeader.vue";
import CriteriaService from "@/services/criteria.service";
import ChoiceService from "@/services/choice.service";
import EvaluationService from "@/services/evaluation.service";

import { Form, Field, ErrorMessage } from "vee-validate";
import * as yup from "yup";

export default {
  name: "EvaluationPage",
  components: { AppHeader, Form, Field, ErrorMessage },
  data() {
    const schema = yup.object().shape({
      criteria_id: yup.string().required("Choisissez un critère"),
      choice_id: yup.string().required("Choisissez un choix"),
      score: yup.number().required("Score requis"),
    });

    return {
      step_id: this.$route.params.step_id,
      criteria: [],
      choices: [],
      message: "",
      schema,
    };
  },
  methods: {
    loadData() {
      CriteriaService.getAll(this.step_id)
        .then((res) => (this.criteria = res.data))
        .catch((e) => console.log(e));

      ChoiceService.getAll(this.step_id)
        .then((res) => (this.choices = res.data))
        .catch((e) => console.log(e));
    },

    sendEval(values) {
      this.message = "";

      EvaluationService.create(values)
        .then((res) => {
          this.message = res.data.message;
        })
        .catch((e) => {
          this.message = e.response?.data?.message || "Erreur.";
        });
    },
  },
  mounted() {
    this.loadData();
  },
};
</script>

<style scoped>
.register-page {
  padding: 80px 60px;
}
.register-container {
  background: var(--white);
  display: grid;
  min-height: 500px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05);
}
.register-right {
  padding: 60px;
}
.register-header h2 {
  font-size: 32px;
}
.register-header p {
  color: var(--gray);
  margin: 10px 0 30px;
}
.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
}
.form-group label {
  margin-bottom: 5px;
  font-weight: 500;
}
.form-group input,
.form-group select {
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
}
.error-feedback {
  color: red;
  font-size: 14px;
}
.msg {
  margin-top: 14px;
  font-weight: 600;
}
@media (max-width: 900px) {
  .register-page {
    padding: 40px 20px;
  }
  .register-right {
    padding: 40px 20px;
  }
}
</style>
