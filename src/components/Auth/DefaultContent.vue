<template>
    <header>
        <div class="logo"><router-link to="/">ProcessFlow</router-link></div>
        <nav>
            <a href="#Hero">Accueil</a>
            <a href="#Features">Fonctionnalités</a>
            <a href="#Pricing">Tarifs</a>
            <a href="#Feedbacks">Feedbacks</a>
        </nav>
        <div class="header-actions">
            <router-link to="/login"><button class="btn btn-outline">
            Connexion
            </button></router-link>
            <router-link to="/register"><button class="btn btn-primary">
                S'inscrire
            </button></router-link>
        </div>
    </header>

    <section class="hero" id="Hero">
        <div class="hero-text">
            <h1>Centralisez et automatisez vos processus métier</h1>
            <p>
            Une plateforme SaaS tout-en-un pour gérer vos workflows, abonnements,
            équipes et performances en temps réel.
            </p>
            <div class="hero-actions">
            <router-link to="/register" class="btn btn-primary">Démarrer gratuitement
            </router-link>
            </div>
        </div>
        <div class="hero-image">
            <img src="@/assets/img/process.svg" alt="Dashboard SaaS">
        </div>
    </section>

    <section class="partners">
        <div>Startups</div>
        <div>PME</div>
        <div>FinTech</div>
        <div>Agences</div>
        <div>Entreprises</div>
    </section>

    <section class="benefits" id="Features">
        <img src="@/assets/img/work.svg">
        <div class="benefit-list">
            <div><h2>Pourquoi choisir ProcessFlow ?</h2></div>
            <div>✔️ Gain de temps et automatisation</div>
            <div>✔️ Suivi clair des décisions et validations</div>
            <div>✔️ Vision globale des performances</div>
            <div>✔️ Adapté aux équipes multi-entreprises</div>
        </div>
    </section>

    <section class="pricing-section" id="Pricing">
      <h1 class="pricing-title">Tarifs</h1>
      <p class="pricing-subtitle">
        Choissez le plan selon vos besoin. Nous serons là si vous avez besoin d'aide.
      </p>
      <div class="pricing-container">
        <div class="pricing-card">
            <h3>Gratuit</h3>
            <p>$0</p>
            <p>
                Ideal pour les débutants ou les étudiants.
            </p>
            <p><router-link to="/register" class="btn btn-primary">Inscrivez-vous gratuitement</router-link></p>
            <ul class="features">
                <li>1 entreprise/équipe</li>
                <li>5 projets</li>
                <li>5 membres par projet</li>
                <li>Processuss décisionnel</li>
                <li>Rapport complet et export en pdf</li>
            </ul>
        </div>
        <div class="pricing-card">
          <h3>Professionnel</h3>
            <p>$10</p>
            <p>
              Ideal pour les professionnels ou les petites entreprises.
            </p>
            <p><router-link to="/register" class="btn btn-primary">Commencez maintenant</router-link></p>
            <ul class="features">
                <li>10 entreprise/équipe</li>
                <li>projets illimités </li>
                <li>membres illimités par projet</li>
                <li>Processuss décisionnel</li>
                <li>Rapport complet et export en pdf</li>
            </ul>
        </div>
      </div>
    </section>

    <section class="instruction" id="Feedbacks">
        <div>
            <h2>Déployez ProcessFlow dans votre entreprise</h2>
            <p>
            Gérez plusieurs équipes, suivez l’historique des abonnements
            et pilotez vos performances avec précision.
            </p>
            <router-link to="/register"><button class="btn btn-primary">
              Commencer maintenant
            </button></router-link>
        </div>
        <img src="@/assets/img/completed.svg">
    </section>

    <section class="testimonials">
        <h2>Ils nous font confiance</h2>
        <div class="testimonial-grid">
            <div class="testimonial">
            “Nous avons réduit nos délais de validation de 40%.”
            </div>
            <div class="testimonial">
            “Une visibilité complète sur nos processus internes.”
            </div>
            <div class="testimonial">
            “Simple, puissant et parfaitement adapté aux PME.”
            </div>
        </div>
    </section>
    <section class="final">
        <h2>Prêt à optimiser vos processus ?</h2>
        <p>Lancez-vous dès aujourd’hui, sans carte bancaire.</p>
        <router-link to="/register"><button class="btn btn-primary">
            Créer mon compte
        </button></router-link>
    </section>
</template>
<style scoped>
.partners {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  padding: 30px;
  display: flex;
  justify-content: space-around;
  color: white;
  font-weight: 600;
}

.search-section {
  padding: 50px;
  text-align: center;
}

.search-box {
  display: flex;
  max-width: 500px;
  margin: 20px auto;
}

.search-box input {
  flex: 1;
  padding: 12px;
  border-radius: 25px 0 0 25px;
  border: none;
}

.search-box button {
  padding: 12px 20px;
  border-radius: 0 25px 25px 0;
  border: none;
  background: var(--primary);
  color: white;
  cursor: pointer;
}

.benefits {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 60px;
  gap: 40px;
}

.benefits img {
  width: 100%;
  border-radius: 5px;
}

.benefit-list div {
  margin-bottom: 20px;
}

.pricing-section {
  padding: 80px 20px;
  text-align: center;
}
.pricing-title {
  font-size: 36px;
  font-weight: 600;
  margin-bottom: 20px;
}
.pricing-subtitle {
  max-width: 600px;
  margin: 0 auto 60px;
  font-size: 16px;
  color: var(--dark);
  line-height: 1.6;
}
.pricing-container {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
}
.pricing-card {
  background: var(--light));
  border-radius: 8px;
  padding: 40px 30px;
  width: 350px;
  text-align: left;
  border: 1px solid var(light);
  transition: 0.3s ease;
}
.pricing-card:hover {
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  transform: translateY(-5px);
}
.pricing-card h3 {
  font-size: 22px;
  margin-bottom: 10px;
}
.pricing-card p {
  font-size: 14px;
  color: var(--dark);
  margin-bottom: 25px;
}
.features {
  list-style: none;
}
.features li {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
  font-size: 14px;
  color: var(--dark);
}
.features li::before {
  content: "✔";
  color: var(--secondary);
  font-weight: bold;
  margin-right: 10px;
}

.instruction {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 60px;
  align-items: center;
}
.instruction h2, .instruction p {
  margin: 0 auto 10px;
}
.instruction img {
  width: 70%;
  border-radius: 15%;
}

.testimonials {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  padding: 60px;
  color: white;
  text-align: center;
}

.testimonial-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 30px;
}

.testimonial {
  background: white;
  color: var(--dark);
  padding: 20px;
  border-radius: 20px;
}
.final {
  padding: 20px;
  padding: 60px;
  align-items: center;
}
.final h2, .final p {
  margin: 0 auto 10px;
}
@media (max-width: 900px) {
  .benefits,
  .instructor {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .course-grid,
  .testimonial-grid {
    grid-template-columns: 1fr;
  }
  .pricing-container {
    flex-direction: column;
    align-items: center;
            }
  .pricing-card {
    width: 100%;
    max-width: 400px;
  }
}
</style>