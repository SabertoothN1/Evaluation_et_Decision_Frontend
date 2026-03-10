import AuthService from '../services/auth.service';
import UserService from "../services/user.service";
const user = JSON.parse(localStorage.getItem('user'));
const initialState = user
  ? { status: { loggedIn: true }, user }
  : { status: { loggedIn: false }, user: null };

export const auth = {
  namespaced: true,
  state: initialState,
  actions: {
    login({ commit }, user) {
      return AuthService.login(user).then(
        user => {
          commit('loginSuccess', user);
          return Promise.resolve(user);
        },
        error => {
          commit('loginFailure');
          return Promise.reject(error);
        }
      );
    },
    logout({ commit }) {
      AuthService.logout();
      commit('logout');
    },
    register({ commit }, user) {
      return AuthService.register(user).then((response) => {
        if (response.data.accessToken) {
          commit('loginSuccess', response.data);
        }
        return Promise.resolve(response.data);
      },
      (error) => {
        commit('registerFailure');
        return Promise.reject(error);
      }
      );
    },
    async checkAuth({ commit }) {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user || !user.accessToken) {
        commit("logout");
        return;
      }
      try {
        await UserService.getCurrentUser();
        commit("loginSuccess", user);
      } catch (e) {
        localStorage.removeItem("user");
        commit("logout");
      }
    }
  },
  mutations: {
    loginSuccess(state, user) {
      state.status.loggedIn = true;
      state.user = user;
    },
    loginFailure(state) {
      state.status.loggedIn = false;
      state.user = null;
    },
    logout(state) {
      state.status.loggedIn = false;
      state.user = null;
    },
    registerSuccess(state) {
      state.status.loggedIn = false;
    },
    registerFailure(state) {
      state.status.loggedIn = false;
    },
  }
};