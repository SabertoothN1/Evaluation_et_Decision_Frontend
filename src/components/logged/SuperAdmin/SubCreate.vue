<template>
<AppHeader />
<section class="register-page">
  <div class="register-container">
      <div class="register-header">
        <h2>Créer une Abonnement</h2>
      </div>
      <Form class="register-form" @submit="createSubscription" :validation-schema="schema">
        <div class="form-group">
          <label for="name">Nom</label>
          <Field name="name" type="text" required />
          <ErrorMessage name="name" class="error-feedback" />
        </div>
        <div class="form-group">
          <label for="description">Description</label>
          <Field name="description" type="text" required />
          <ErrorMessage name="description" class="error-feedback" />
        </div>
        <div class="form-group">
          <label for="price">Prix</label>
          <Field name="price" type="number" required />
          <ErrorMessage name="price" class="error-feedback" />
        </div>
        <div class="form-group">
          <label for="max_processes">Nombre maximale de procedure</label>
          <Field name="max_processes" type="number" required />
          <ErrorMessage name="max_processes" class="error-feedback" />
        </div>
        <div class="form-group">
          <label for="max_users_per_process">Nombre max d'utilisateurs par procedure</label>
          <Field name="max_users_per_process" type="text" required />
          <ErrorMessage name="max_users_per_process" class="error-feedback" />
        </div>
        <div class="form-group">
          <label for="max_steps_per_process">Nombre d'etape max par procedure</label>
          <Field name="max_steps_per_process" type="text" required />
          <ErrorMessage name="max_steps_per_process" class="error-feedback" />
        </div>
        <div class="form-group">
          <label for="sector">Nombre de critères max par étapes</label>
          <Field name="max_criteria_per_step" type="number" required />
          <ErrorMessage name="max_criteria_per_step" class="error-feedback" />
        </div>
        <div class="form-group">
          <label for="sector">Nombre de choix max par étapes</label>
          <Field name="max_choices_per_step" type="number" required />
          <ErrorMessage name="max_choices_per_step" class="error-feedback" />
        </div>
        <button type="submit" class="btn btn-primary register-btn">
          Envoyer
        </button>
      </Form>
      <p v-if="envoi">{{message}}</p>
  </div>
</section>
</template>
<script>
import AppHeader from "@/components/Nav/AppHeader.vue";
import SubService from "@/services/subscription.service";
import { Form, Field, ErrorMessage } from "vee-validate";
import * as yup from "yup";
export default {
  name: "SubCreate",
  components: {
    Form,
    Field,
    ErrorMessage,
    AppHeader
  },
  data() {
    const schema = yup.object().shape({
      name: yup.string().required("Nom requis!"),
      description: yup.string().required("Description requis"),
      price: yup.number().required("requis"),
      max_processes: yup.number().required("requis"),
      max_users_per_process: yup.number().required("requis"),
      max_steps_per_process: yup.number().required("requis"),
      max_criteria_per_step: yup.number().required("requis"),
      max_choices_per_step: yup.number().required("requis"),
    });
    return {
      envoi: false,
      message: "",
      schema
    };
  },
  methods: {
    createSubscription(values){
      this.message="";
      console.log(values);
      SubService.create(values)
        .then(response => {
          console.log(response.data);
          this.message = response.data.message;
          this.envoi = true;
        })
        .catch(e => {
          console.log(e);
        });
    }
  }
};
</script>