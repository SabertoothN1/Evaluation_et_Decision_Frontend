import axios from "axios";
import authHeader from "./auth-header";

const API_URL = "http://localhost:5000/dash/";

class EvaluationService {
  create(data) {
    return axios.post(API_URL + "evaluations", data, {headers: authHeader(),});
  }

  getAll(step_id) {
    return axios.get(API_URL + `steps/${step_id}/evaluations`, {headers: authHeader(),});
  }
}

export default new EvaluationService();
