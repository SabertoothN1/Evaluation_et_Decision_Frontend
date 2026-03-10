import axios from "axios";
import authHeader from "./auth-header";

const API_URL = "http://localhost:5000/dash/";

class StepService {
  getAll(process_id) {
    return axios.get(API_URL + `processes/${process_id}/steps`, {headers: authHeader(),});
  }
  create(process_id, data) {
    return axios.post(API_URL + `processes/${process_id}/steps`, data, {headers: authHeader(),});
  }
  delete(step_id) {
    return axios.delete(API_URL + `steps/${step_id}`, {headers: authHeader(),});
  }
  deleteAll(process_id) {
    return axios.delete(API_URL + `processes/${process_id}/steps`, {headers: authHeader(),});
  }
}

export default new StepService();
