import axios from "axios";
import authHeader from "./auth-header";

const API_URL = "http://localhost:5000/dash/";

class ProcessService {
  getAllByCompany(company_id) {
    return axios.get(API_URL + `companies/${company_id}/processes`, {headers: authHeader(),});
  }
  getAllMine() {
    return axios.get(API_URL + `my-processes`, {headers: authHeader(),});
  }
  get(process_id) {
    return axios.get(API_URL + `processes/${process_id}`, {headers: authHeader(),});
  }
  create(company_id, data) {
    return axios.post(API_URL + `companies/${company_id}/processes`, data, {headers: authHeader(),});
  }
  delete(process_id) {
    return axios.delete(API_URL + `processes/${process_id}`, {headers: authHeader(),});
  }
  deleteAllByCompany(company_id) {
    return axios.delete(API_URL + `companies/${company_id}/processes`, {headers: authHeader(),});
  }
}

export default new ProcessService();
