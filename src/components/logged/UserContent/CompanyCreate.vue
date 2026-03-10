<template>
  <AppHeader />
  <section class="page">
    <div class="card">
      <div class="card-header">
        <h2>Créer une companie</h2>
        <p>Ajoutez votre entreprise et commencez à gérer vos processus.</p>
      </div>

      <Form class="form" @submit="createCompany" :validation-schema="schema">
        <div class="form-group">
          <label for="name">Nom</label>
          <Field name="name" type="text" placeholder="Ex: Agrivet" />
          <ErrorMessage name="name" class="error-feedback" />
        </div>

        <div class="form-group">
          <label for="sector">Secteur</label>
          <Field name="sector" type="text" placeholder="Ex: Technologie, Commerce, Santé..." />
          <ErrorMessage name="sector" class="error-feedback" />
        </div>

        <div class="form-group">
          <label for="subscription_id">Abonnement</label>
          <div class="select-wrapper">
            <Field as="select" name="subscription_id" class="select">
              <option value="" disabled>-- Sélectionner un abonnement --</option>
              <option
                v-for="(subscription, index) in subscriptions"
                :key="index"
                :value="subscription.id"
              >
                {{ subscription.name }}
              </option>
            </Field>
          </div>
          <ErrorMessage name="subscription_id" class="error-feedback" />
        </div>

        <button type="submit" class="btn btn-primary submit-btn">
          Créer la companie
        </button>

        <p v-if="envoi" class="form-message">
          {{ message }}
        </p>
      </Form>
    </div>
  </section>
</template>
<script>
import AppHeader from "@/components/Nav/AppHeader.vue";
import CompanyService from "@/services/company.service";
import SubService from "@/services/subscription.service";
import { Form, Field, ErrorMessage } from "vee-validate";
import * as yup from "yup";
export default {
  name: "CompanyCreate",
  components: {
    Form,
    Field,
    ErrorMessage,
    AppHeader
  },
  data() {
    const schema = yup.object().shape({
      name: yup.string().required("Nom requis!"),
      sector: yup.string().required("Secteur requis"),
      subscription_id: yup.string().required("Choisissez un abonnement"),
    });
    return {
      subscriptions: [],
      envoi: false,
      message: "",
      schema
    };
  },
  methods: {
    retrieveSubscription() {
      SubService.getAllSub()
        .then(response => {
          this.subscriptions = response.data;
          console.log(response.data);
        })
        .catch(e => {
          console.log(e);
        });
    },
    
    createCompany(values){
      this.message="";
      console.log(values);
      CompanyService.create(values)
        .then(response => {
          console.log(response.data);
          this.message = response.data.message;
          this.envoi = true;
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
    this.retrieveSubscription();
  }
};
</script>
<style scoped>
.page {
  min-height: calc(100vh - 90px);
  display: grid;
  place-items: center;
  padding: 35px 18px;
}

.card {
  width: 100%;
  max-width: 560px;
  background: white;
  border-radius: 22px;
  padding: 26px;
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.06);
}

.card-header {
  margin-bottom: 18px;
}

.card-header h2 {
  font-size: 26px;
  font-weight: 900;
  letter-spacing: -0.4px;
}

.card-header p {
  margin-top: 8px;
  color: var(--gray);
  font-weight: 500;
  line-height: 1.4;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

label {
  font-weight: 800;
  font-size: 13px;
  color: var(--dark);
}

input,
select {
  width: 100%;
  padding: 12px 14px;
  border-radius: 16px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  background: rgba(0, 0, 0, 0.02);
  outline: none;
  font-weight: 600;
  transition: 0.2s;
}

input:focus,
select:focus {
  border-color: rgba(0, 0, 0, 0.25);
  background: white;
  box-shadow: 0 0 0 4px rgba(0, 0, 0, 0.04);
}

.select-wrapper {
  position: relative;
}

.select {
  appearance: none;
  cursor: pointer;
}

.select-wrapper::after {
  content: "▾";
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  font-size: 14px;
  font-weight: 900;
  color: rgba(0, 0, 0, 0.55);
}

.submit-btn {
  margin-top: 6px;
  width: 100%;
  border-radius: 999px;
  padding: 12px 18px;
  font-size: 14px;
  font-weight: 900;
}

.form-message {
  margin-top: 10px;
  text-align: center;
  font-weight: 700;
  color: var(--primary);
}

.error-feedback {
  color: var(--warning) !important;
  font-size: 12px;
  font-weight: 700;
}
</style>