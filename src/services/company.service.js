import axios from 'axios';
import authHeader from './auth-header';

const API_URL = 'http://localhost:5000/dash/';
class CompanyService {
  getAll() {
    return axios.get(API_URL + "companies", { headers: authHeader() });
  }

  get(id) {
    return axios.get(API_URL + `companies/${id}`, { headers: authHeader() });
  }

  create(data) {
    return axios.post(API_URL + "companies", data, { headers: authHeader() });
  }
  delete(id) {
    return axios.delete(API_URL + `companies/${id}`, { headers: authHeader() });
  }

  deleteAll() {
    return axios.delete(API_URL + `companies`, { headers: authHeader() });
  }
}

export default new CompanyService();