<template>
  <AppHeader />

  <div class="content-app">
    <div class="content">
      <div class="list-section">
        <h4>Choix (Step #{{ step_id }})</h4>

        <ul class="content-list">
          <li
            v-for="(ch, index) in choices"
            :key="ch.id"
            :class="{ active: index === currentIndex }"
            @click="setActive(ch, index)"
          >
            {{ ch.name }}
          </li>
        </ul>
      </div>

      <div class="details-section">
        <div v-if="current">
          <h4>Détails</h4>
          <div class="detail-row"><label>Nom:</label> {{ current.name }}</div>
          <div class="detail-row"><label>Description:</label> {{ current.description }}</div>
          <div class="detail-row"><label>Fichier:</label> {{ current.file_url }}</div>
        </div>

        <div v-else>
          <p>Cliquer sur un choix...</p>
        </div>

        <hr style="margin: 25px 0" />

        <h4>Ajouter un choix</h4>

        <Form @submit="createChoice" :validation-schema="schema">
          <div class="form-group">
            <label>Nom</label>
            <Field name="name" type="text" />
            <ErrorMessage name="name" class="error-feedback" />
          </div>

          <div class="form-group">
            <label>Description</label>
            <Field name="description" type="text" />
          </div>

          <div class="form-group">
            <label>File URL</label>
            <Field name="file_url" type="text" />
          </div>

          <button class="btn btn-primary" type="submit">Ajouter</button>
        </Form>

        <p v-if="message" class="msg">{{ message }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import AppHeader from "@/components/Nav/AppHeader.vue";
import ChoiceService from "@/services/choice.service";
import { Form, Field, ErrorMessage } from "vee-validate";
import * as yup from "yup";

export default {
  name: "ChoiceList",
  components: { AppHeader, Form, Field, ErrorMessage },
  data() {
    const schema = yup.object().shape({
      name: yup.string().required("Nom requis"),
    });

    return {
      step_id: this.$route.params.step_id,
      choices: [],
      current: null,
      currentIndex: -1,
      message: "",
      schema,
    };
  },
  methods: {
    retrieve() {
      ChoiceService.getAll(this.step_id)
        .then((res) => (this.choices = res.data))
        .catch((e) => console.log(e));
    },
    setActive(item, index) {
      this.current = item;
      this.currentIndex = index;
    },
    createChoice(values) {
      this.message = "";

      ChoiceService.create(this.step_id, values)
        .then((res) => {
          this.message = res.data.message;
          this.retrieve();
        })
        .catch((e) => {
          this.message = e.response?.data?.message || "Erreur.";
        });
    },
  },
  mounted() {
    this.retrieve();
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
.content-list {
  list-style: none;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 20px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
}
.content-list li {
  padding: 12px 20px;
  cursor: pointer;
  border-bottom: 1px solid #eee;
}
.content-list li.active {
  background: var(--secondary);
  color: white;
  font-weight: 600;
}
.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
}
.form-group input {
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
}
.error-feedback {
  color: red;
  font-size: 14px;
}
.msg {
  margin-top: 12px;
  font-weight: 600;
}
@media (max-width: 900px) {
  .content {
    grid-template-columns: 1fr;
  }
}
</style>
