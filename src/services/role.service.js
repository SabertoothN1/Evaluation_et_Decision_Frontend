import axios from "axios";
import authHeader from "./auth-header";

const API_URL = "http://localhost:5000/dash/";

class RoleService {
  getAllRoles() {
    return axios.get(API_URL + "roles", {
      headers: authHeader(),
    });
  }
}

export default new RoleService();
