import axios from "axios";

const BASE_URL = "http://localhost:8081/login";

class LoginService {

    login(user) {
        return axios.post(BASE_URL, user);
    }

}

export default new LoginService();