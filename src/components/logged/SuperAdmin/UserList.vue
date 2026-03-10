<template>
<AppHeader />
<section class="user-list">
  <h2>Liste des utilisateurs</h2>
  <ul class="users" v-if="currentUser">
    <li class="user-item">
      <button  class="btn btn-outline" @click="removeUser">
                Supprimer l'utilisateur sélectionné
      </button>
    </li>
  </ul>
  <ul class="users">
    <li class="user-item" :class="{ active: index == currentIndex }" v-for="(user, index) in users" :key="index" @click="setActiveUser(user, index)" >
      <div class="user-info">
        <span class="user-lastname">{{ user.lastname }}</span>
        <span class="user-email">{{ user.email }}</span>
      </div>
    </li>
  </ul>
</section>
</template>
<script>
import AppHeader from "@/components/Nav/AppHeader.vue";
import UserService from "@/services/user.service";

export default {
  name: "UserList",
  components: { AppHeader},
  data() {
    return {
      users: [],
      currentUser: null,
      currentIndex: -1
    };
  },
  methods: {
    retrieveUsers() {
      UserService.getAllUser()
        .then(response => {
          this.users = response.data;
          console.log(response.data);
        })
        .catch(e => {
          console.log(e);
        });
    },

    refreshList() {
      this.retrieveUsers();
      this.currentUser = null;
      this.currentIndex = -1;
    },

    setActiveUser(user, index) {
      this.currentUser = user;
      this.currentIndex = user ? index : -1;
    },

    removeUser() {
      UserService.deleteUser(this.currentUser.id)
        .then(response => {
          console.log(response.data);
          this.refreshList();
        })
        .catch(e => {
          console.log(e);
        });
    }
  },
  mounted() {
    this.retrieveUsers();
  }
};
</script>

<style scoped>
.user-list {
  padding: 60px;
}

.user-list h2 {
  margin-bottom: 25px;
  font-size: 28px;
}

.users {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.user-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 18px 25px;
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.04);
  transition: 0.2s ease;
}

.user-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
}

.user-info {
  display: flex;
  flex-direction: column;
}

.user-lastname {
  font-weight: 600;
  font-size: 16px;
}

.user-email {
  font-size: 14px;
  color: var(--gray);
  margin-top: 4px;
}

.btn-sm {
  padding: 6px 14px;
  font-size: 13px;
  border-radius: 20px;
  text-decoration: none;
  display: inline-block;
}

@media (max-width: 600px) {
  .user-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .user-item a {
    align-self: flex-end;
  }
}

</style>