import React, { createContext, useState, useEffect } from 'react';
import { medicineService } from '../services/medicineService';

export const MedicineContext = createContext();

export const MedicineProvider = ({ children }) => {
  const [medicines, setMedicines] = useState([]);
  const [doseLogs, setDoseLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMedicines();
    fetchDoseLogs();
  }, []);

  const fetchMedicines = async () => {
    try {
      setLoading(true);
      const data = await medicineService.getAllMedicines();
      setMedicines(data);
    } catch (error) {
      console.error('Error fetching medicines:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDoseLogs = async () => {
    try {
      const data = await medicineService.getDoseLogs();
      setDoseLogs(data);
    } catch (error) {
      console.error('Error fetching dose logs:', error);
    }
  };

  const addMedicine = async (medicineData) => {
    try {
      const newMedicine = await medicineService.createMedicine(medicineData);
      setMedicines([...medicines, newMedicine]);
      return newMedicine;
    } catch (error) {
      console.error('Error adding medicine:', error);
      throw error;
    }
  };

  const updateMedicine = async (id, medicineData) => {
    try {
      const updated = await medicineService.updateMedicine(id, medicineData);
      setMedicines(medicines.map(m => m._id === id ? updated : m));
      return updated;
    } catch (error) {
      console.error('Error updating medicine:', error);
      throw error;
    }
  };

  const deleteMedicine = async (id) => {
    try {
      await medicineService.deleteMedicine(id);
      setMedicines(medicines.filter(m => m._id !== id));
    } catch (error) {
      console.error('Error deleting medicine:', error);
      throw error;
    }
  };

  const logDose = async (medicineId, time, taken) => {
    try {
      const newLog = await medicineService.logDose(medicineId, time, taken);
      setDoseLogs([...doseLogs, newLog]);
      return newLog;
    } catch (error) {
      console.error('Error logging dose:', error);
      throw error;
    }
  };

  return (
    <MedicineContext.Provider value={{
      medicines,
      doseLogs,
      loading,
      addMedicine,
      updateMedicine,
      deleteMedicine,
      logDose,
      fetchMedicines,
      fetchDoseLogs
    }}>
      {children}
    </MedicineContext.Provider>
  );
};