import axios from 'axios';
import authHeader from './auth-header';

const API_URL = 'http://localhost:5000/dash/';

class UserService {
  getAllUser() {
    return axios.get(API_URL + "users", { headers: authHeader() });
  }
  getCurrentUser() {
    return axios.get(API_URL + "profile", { headers: authHeader() });
  }
  deleteUser(id) {
    return axios.delete(API_URL + `users/${id}`, { headers: authHeader() });
  }
}

export default new UserService();