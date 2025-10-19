import api from './api';

export const medicineService = {
  async getAllMedicines() {
    const response = await api.get('/medicine');
    return response.data;
  },

  async getMedicineById(id) {
    const response = await api.get(`/medicine/${id}`);
    return response.data;
  },

  async createMedicine(medicineData) {
    const response = await api.post('/medicine', medicineData);
    return response.data;
  },

  async updateMedicine(id, medicineData) {
    const response = await api.put(`/medicine/${id}`, medicineData);
    return response.data;
  },

  async deleteMedicine(id) {
    const response = await api.delete(`/medicine/${id}`);
    return response.data;
  },

  async getDoseLogs() {
    const response = await api.get('/doselog');
    return response.data;
  },

  async logDose(medicineId, time, taken) {
    const response = await api.post('/doselog', { medicineId, time, taken });
    return response.data;
  }
};