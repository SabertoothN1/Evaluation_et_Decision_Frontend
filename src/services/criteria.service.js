import axios from "axios";
import authHeader from "./auth-header";

const API_URL = "http://localhost:5000/dash/";

class CriteriaService {
  getAll(step_id) {
    return axios.get(API_URL + `steps/${step_id}/criteria`, {headers: authHeader(),});
  }

  create(step_id, data) {
    return axios.post(API_URL + `steps/${step_id}/criteria`, data, {headers: authHeader(),});
  }
}
export default new CriteriaService();