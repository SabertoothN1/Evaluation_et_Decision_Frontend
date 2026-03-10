import axios from 'axios';

const API_URL = 'http://localhost:5000/auth/';

class AuthService {
  login(user) {
    console.log("login : ");
    console.log(user);
    return axios.post(API_URL + 'login', {
        email: user.email,
        password: user.password
    })
    .then(response => {
        console.log("response:");
        console.log(response);
        if (response.data.accessToken) {
          localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
    });
  }

  logout() {
    localStorage.removeItem('user');
  }

  register(user) {
    return axios.post(API_URL + 'register', {
      email: user.email,
      firstname: user.firstname,
      lastname: user.lastname,
      phone: user.phone,
      password: user.password
    })
    .then(response => {
        console.log("response:");
        console.log(response);
        if (response.data.accessToken) {
          localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
    }); 
  }
}

export default new AuthService();