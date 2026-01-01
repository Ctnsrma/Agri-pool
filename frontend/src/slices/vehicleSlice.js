import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  vehicles: [],
  myVehicles: [],
  loading: false,
  error: null,
};

const vehicleSlice = createSlice({
  name: 'vehicle',
  initialState,
  reducers: {
    // Fetch vehicles
    fetchVehiclesStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchVehiclesSuccess(state, action) {
      state.loading = false;
      state.vehicles = action.payload;
    },
    fetchVehiclesFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch my vehicles
    fetchMyVehiclesStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchMyVehiclesSuccess(state, action) {
      state.loading = false;
      state.myVehicles = action.payload;
    },
    fetchMyVehiclesFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    // Create vehicle
    createVehicleStart(state) {
      state.loading = true;
      state.error = null;
    },
    createVehicleSuccess(state, action) {
      state.loading = false;
      state.myVehicles.push(action.payload);
    },
    createVehicleFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    // Update vehicle status
    updateVehicleStatusStart(state) {
      state.loading = true;
      state.error = null;
    },
    updateVehicleStatusSuccess(state, action) {
      state.loading = false;
      const index = state.myVehicles.findIndex((v) => v._id === action.payload._id);
      if (index !== -1) {
        state.myVehicles[index] = action.payload;
      }
    },
    updateVehicleStatusFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    // Clear error
    clearError(state) {
      state.error = null;
    },
  },
});

export const {
  fetchVehiclesStart,
  fetchVehiclesSuccess,
  fetchVehiclesFailure,
  fetchMyVehiclesStart,
  fetchMyVehiclesSuccess,
  fetchMyVehiclesFailure,
  createVehicleStart,
  createVehicleSuccess,
  createVehicleFailure,
  updateVehicleStatusStart,
  updateVehicleStatusSuccess,
  updateVehicleStatusFailure,
  clearError,
} = vehicleSlice.actions;

export default vehicleSlice.reducer;
