import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../slices/authSlice';
import transportReducer from '../slices/transportSlice';
import vehicleReducer from '../slices/vehicleSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    transport: transportReducer,
    vehicle: vehicleReducer,
  },
});

export default store;
