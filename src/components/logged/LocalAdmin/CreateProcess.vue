<template>
<AppHeader />

<section class="register-page">
  <div class="register-container">
    <div class="register-header">
      <h2>Créer un processus</h2>
      <p>Company ID: {{ company_id }}</p>
    </div>

    <Form class="register-form" @submit="createProcess" :validation-schema="schema">
      <div class="form-group">
        <label for="name">Titre</label>
        <Field name="name" type="text" required />
        <ErrorMessage name="name" class="error-feedback" />
      </div>

      <div class="form-group">
        <label for="description">Description</label>
        <Field name="description" type="text" />
        <ErrorMessage name="description" class="error-feedback" />
      </div>

      <button type="submit" class="btn btn-primary register-btn">
        Envoyer
      </button>

      <router-link :to="'/companies/process/' + company_id" class="btn btn-outline back-btn">
        Retour
      </router-link>
    </Form>

    <p v-if="envoi">{{ message }}</p>
  </div>
</section>
</template>

<script>
import AppHeader from "@/components/Nav/AppHeader.vue";
import ProcessService from "@/services/process.service";
import { Form, Field, ErrorMessage } from "vee-validate";
import * as yup from "yup";

export default {
  name: "CreateProcess",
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
    });

    return {
      company_id: null,
      envoi: false,
      message: "",
      schema,
    };
  },
  methods: {
    createProcess(values) {
      this.message = "";
      this.envoi = false;
      ProcessService.create(this.company_id, values)
        .then((response) => {
          this.message = response.data.message || "Process créé !";
          this.envoi = true;
          setTimeout(() => {
            this.$router.push("/companies/process/" + this.company_id);
          }, 800);
        })
        .catch((e) => {
          console.log(e);
          this.message = "Erreur lors de la création.";
          this.envoi = true;
        });
    },
  },
  mounted() {
    this.company_id = this.$route.params.company_id;
  },
};
</script>

<style scoped>
.register-page {
  padding: 80px 60px;
}
.register-container {
  background: var(--white);
  min-height: 450px;
  border-radius: 20px;
  padding: 60px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.05);
  max-width: 700px;
  margin: 0 auto;
}
.register-header h2 {
  font-size: 32px;
}
.register-header p {
  color: var(--gray);
  margin: 10px 0 30px;
}
.register-form {
  display: flex;
  flex-direction: column;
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
.form-group input {
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  outline: none;
  transition: 0.3s;
}
.form-group input:focus {
  border-color: var(--primary);
}
.register-btn {
  margin-top: 10px;
  width: 180px;
}
.back-btn {
  margin-top: 12px;
  width: 180px;
}
@media (max-width: 900px) {
  .register-page {
    padding: 40px 20px;
  }
  .register-container {
    padding: 40px 20px;
  }
}
</style>
