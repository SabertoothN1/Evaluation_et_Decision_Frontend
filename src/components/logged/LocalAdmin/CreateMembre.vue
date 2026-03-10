<template>
  <AppHeader />

  <section class="register-page">
    <div class="register-container">
      <div class="register-header">
        <h2>Ajouter un membre</h2>
        <p>Company ID : {{ company_id }}</p>
      </div>

      <Form class="register-form" @submit="createMember" :validation-schema="schema">
        <div class="form-group">
          <label for="email">Email du membre</label>
          <Field name="email" type="email" placeholder="ex: membre@gmail.com" />
          <ErrorMessage name="email" class="error-feedback" />
        </div>
        <div class="form-group">
          <label for="role_id">Rôle</label>
          <Field as="select" name="role_id" id="selection">
            <option value="" disabled>-- Selectionner un rôle --</option>
            <option v-for="(role, index) in roles" :key="index" :value="role.id">
              {{ role.name }}
            </option>
          </Field>
          <ErrorMessage name="role_id" class="error-feedback" />
        </div>

        <button type="submit" class="btn btn-primary register-btn">
          Ajouter
        </button>
      </Form>
      <p v-if="envoi" :class="success ? 'success-msg' : 'error-msg'">
        {{ message }}
      </p>
      <div class="actions">
        <router-link class="btn btn-outline" :to="`/companies/members/${company_id}`">
          Retour liste membres
        </router-link>
      </div>
    </div>
  </section>
</template>

<script>
import AppHeader from "@/components/Nav/AppHeader.vue";
import MembreService from "@/services/membre.service";
import RoleService from "@/services/role.service";
import { Form, Field, ErrorMessage } from "vee-validate";
import * as yup from "yup";

export default {
  name: "CreateMembre",
  components: {
    Form,
    Field,
    ErrorMessage,
    AppHeader
  },
  data() {
    const schema = yup.object().shape({
      email: yup.string().email("Email invalide").required("Email requis"),
      role_id: yup.string().required("Choisissez un rôle")
    });

    return {
      company_id: this.$route.params.company_id,
      roles: [],
      schema,
      envoi: false,
      message: "",
      success: false
    };
  },

  methods: {
    logout() {
      this.$store.dispatch("auth/logout");
      this.$router.push("/login");
    },

    retrieveRoles() {
      RoleService.getAllRoles()
        .then((response) => {
          this.roles = response.data;
          console.log("roles:", response.data);
        })
        .catch((e) => console.log(e));
    },

    createMember(values) {
      const data = {
        ...values,
        company_id: this.company_id,
      };
      this.envoi = false;
      this.message = "";
      this.success = false;
      MembreService.createMembre(data)
        .then((response) => {
          console.log(response.data);
          this.envoi = true;
          this.success = true;
          this.message = response.data.message || "Membre ajouté avec succès !";
        })
        .catch((e) => {
          console.log(e);
          this.envoi = true;
          this.success = false;

          if (e.response && e.response.data && e.response.data.message) {
            this.message = e.response.data.message;
          } else {
            this.message = "Erreur lors de l'ajout du membre.";
          }
        });
    },
  },

  mounted() {
    this.retrieveRoles();
  },
};
</script>

<style scoped>
.register-page {
  padding: 80px 60px;
}

.register-container {
  background: var(--white);
  min-height: 520px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05);
  padding: 60px;
  max-width: 700px;
  margin: auto;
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

.form-group input,
#selection {
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  outline: none;
  transition: 0.3s;
}

.form-group input:focus,
#selection:focus {
  border-color: var(--primary);
}

.register-btn {
  margin-top: 10px;
  width: 180px;
}

.actions {
  margin-top: 25px;
}

.success-msg {
  margin-top: 18px;
  font-weight: 700;
  color: #0a7b38;
}

.error-msg {
  margin-top: 18px;
  font-weight: 700;
  color: #c21807;
}

@media (max-width: 900px) {
  .register-page {
    padding: 60px 20px;
  }
  .register-container {
    padding: 40px 20px;
  }
}
</style>
