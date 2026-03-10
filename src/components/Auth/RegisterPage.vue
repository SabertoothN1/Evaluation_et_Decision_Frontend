<template>
<header>
  <div class="logo"><router-link to="/">ProcessFlow</router-link></div>
    <div class="header-actions">
    <router-link to="/login"><button class="btn btn-outline">
      Connexion
    </button></router-link>
    <router-link to="/register"><button class="btn btn-primary">
      S'inscrire
    </button></router-link>
  </div>
</header>
<section class="register-page">
  <div class="register-container">
    <div class="register-left">
      <img src="@/assets/img/process.svg" alt="Illustration" />
    </div>
    <div class="register-right">
      <div class="register-header">
        <h2>Inscription</h2>
        <p>Créer votre compte gratuitement</p><p class="error-feedback" v-if="message">{{message}}</p>
      </div>
      <Form class="register-form" @submit="handleRegister" :validation-schema="schema">
        <div class="form-group">
          <label for="firstname">Prénoms</label>
          <Field name="firstname" type="text" required />
          <ErrorMessage name="firstname" class="error-feedback" />
        </div>
        <div class="form-group">
          <label for="lastname">Nom</label>
          <Field name="lastname" type="text" required />
          <ErrorMessage name="lastname" class="error-feedback" />
        </div>
        <div class="form-group">
          <label for="phone">Téléphone</label>
          <Field name="phone" type="phone" required />
          <ErrorMessage name="phone" class="error-feedback" />
        </div>
        <div class="form-group">
          <label for="email">Email</label>
          <Field name="email" type="email" required />
          <ErrorMessage name="email" class="error-feedback" />
        </div>
        <div class="form-group password-group">
          <label for="password">Mot de Passe</label>
          <Field name="password" type="password" id="password" required />
          <ErrorMessage name="password" class="error-feedback" />
        </div>
        <button type="submit" class="btn btn-primary register-btn">
          S'inscrire
        </button>
        <div class="register-social">
          <p>Vous avez déjà un compte ?<router-link to="/login"> Se connecter</router-link></p>
        </div>
      </Form>
    </div>
  </div>
</section>
</template>
<script>
import { Form, Field, ErrorMessage } from "vee-validate";
import * as yup from "yup";
export default {
  name: "RegisterPage",
  components: {
    Form,
    Field,
    ErrorMessage,
  },
  data() { 
    const schema = yup.object().shape({
      firstname: yup
        .string()
        .required("Le prénom est obligatoire!")
        .min(3, "Doit être 3 caractères minimum!")
        .max(20, "Doit être 20 caractères maximum!"),
      lastname: yup
        .string()
        .required("Le nom est obligatoire!")
        .min(3, "Doit être 3 caractères minimum!")
        .max(20, "Doit être 20 caractères maximum!"),
      phone: yup
        .string()
        .required("Le numéro est obligatoire!")
        .max(50, "Doit être 50 caractères maximum!"),
      email: yup
        .string()
        .required("Email requis!")
        .email("cet Email est invalide!")
        .max(50, "Doit être 50 caractères maximum!"),
      password: yup
        .string()
        .required("Le mot de passe est obligatoire!")
        .min(8, "Doit être 8 caractères minimum!")
        .max(40, "Doit être 40 caractères maximum!"),
    });

    return {
      message: "",
      schema,
    };
  },
  computed: {
    loggedIn() {
      return this.$store.state.auth.status.loggedIn;
    },
  },
  mounted() {
    if (this.loggedIn) {
      this.$router.push("/dashboard");
    }
  },
  methods: {
    handleRegister(user){
      this.message="";
      console.log(user)
      this.$store.dispatch("auth/register", user).then(
        (data) => {
          console.log(data);
          if (data.accessToken) {
            this.$router.push("/dashboard");
          } else {
            this.message = "Erreur lors de la connexion";
          }
        },
        (error) => {
          console.log(error);
          this.loading = false;
          this.message =
            error.response?.data?.message || "Erreur inconnue lors de l'inscription";
        }
      );
    }
  }
}

</script>
<style scoped>
.register-page {
  padding: 80px 60px;
}

.register-container {
  background: var(--white);
  display: grid;
  min-height: 600px;
  grid-template-columns: 1fr 1fr;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0,0,0,0.05);
}

.register-left {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px;
}


.register-left img {
  width: 100%;
  height: 100%;
  object-fit: contain;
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

.password-group {
  position: relative;
}

.toggle-password {
  position: absolute;
  right: 15px;
  top: 38px;
  cursor: pointer;
}

.register-btn {
  margin-top: 10px;
  width: 180px;
}

@media (max-width: 900px) {
  .register-container {
    grid-template-columns: 1fr;
  }

  .register-left {
    display: none;
  }

  .register-right {
    padding: 40px 20px;
  }

}
</style>