import axios from 'axios';
import authHeader from './auth-header';

const API_URL = 'http://localhost:5000/dash/';

class MembreService {
  getAllMembre(id) {
    return axios.get(API_URL + `membre/${id}`, { headers: authHeader() });
  }
  createMembre(data) {
    console.log(data);
    return axios.post(API_URL + "membre", data, {headers: authHeader(),});
  }
  deleteMembre(id) {
    return axios.delete(API_URL + `membre/${id}`, { headers: authHeader() });
  }
}

export default new MembreService();