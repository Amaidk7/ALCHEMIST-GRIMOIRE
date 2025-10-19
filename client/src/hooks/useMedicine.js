import { useContext } from 'react';
import { MedicineContext } from '../context/MedicineContext';

export const useMedicine = () => {
  const context = useContext(MedicineContext);
  if (!context) {
    throw new Error('useMedicine must be used within a MedicineProvider');
  }
  return context;
};