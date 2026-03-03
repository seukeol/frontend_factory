import api from './api';

export default {
  getTasks() {
    return api.get('/task/get').then(res => res.data);
  },
  // now using POST for updates, payload should conform to TaskEdit schema
  // any field can be included; at minimum we send { id, amount_done }
  updateTask(edit) {
    return api.post('/task/topup', edit).then(res => res.data);
  }
};