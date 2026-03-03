import api from './api';

export default {
  register(data) {
    return api.post('/user/create', data);
  },
  login(credentials) {
    return api.post('/user/login', credentials).then(res => {
      console.log('authService.login raw response', res);
      return res.data;
    });
  }
};