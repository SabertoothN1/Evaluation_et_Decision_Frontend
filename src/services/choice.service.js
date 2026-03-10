import axios from "axios";
import authHeader from "./auth-header";

const API_URL = "http://localhost:5000/dash/";

class ChoiceService {
  getAll(step_id) {
    return axios.get(API_URL + `steps/${step_id}/choices`, {headers: authHeader(),});
  }

  create(step_id, data) {
    return axios.post(API_URL + `steps/${step_id}/choices`, data, {headers: authHeader(),});
  }
}

export default new ChoiceService();
