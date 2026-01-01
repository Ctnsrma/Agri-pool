import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  requests: [],
  myRequests: [],
  currentRequest: null,
  loading: false,
  error: null,
};

const transportSlice = createSlice({
  name: 'transport',
  initialState,
  reducers: {
    // Fetch all requests
    fetchRequestsStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchRequestsSuccess(state, action) {
      state.loading = false;
      state.requests = action.payload;
    },
    fetchRequestsFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch user's requests
    fetchMyRequestsStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchMyRequestsSuccess(state, action) {
      state.loading = false;
      state.myRequests = action.payload;
    },
    fetchMyRequestsFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    // Create request
    createRequestStart(state) {
      state.loading = true;
      state.error = null;
    },
    createRequestSuccess(state, action) {
      state.loading = false;
      state.myRequests.push(action.payload);
    },
    createRequestFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    // Join request
    joinRequestStart(state) {
      state.loading = true;
      state.error = null;
    },
    joinRequestSuccess(state, action) {
      state.loading = false;
      state.myRequests.push(action.payload);
    },
    joinRequestFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    // Update status
    updateStatusStart(state) {
      state.loading = true;
      state.error = null;
    },
    updateStatusSuccess(state, action) {
      state.loading = false;
      const index = state.myRequests.findIndex((r) => r._id === action.payload._id);
      if (index !== -1) {
        state.myRequests[index] = action.payload;
      }
    },
    updateStatusFailure(state, action) {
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
  fetchRequestsStart,
  fetchRequestsSuccess,
  fetchRequestsFailure,
  fetchMyRequestsStart,
  fetchMyRequestsSuccess,
  fetchMyRequestsFailure,
  createRequestStart,
  createRequestSuccess,
  createRequestFailure,
  joinRequestStart,
  joinRequestSuccess,
  joinRequestFailure,
  updateStatusStart,
  updateStatusSuccess,
  updateStatusFailure,
  clearError,
} = transportSlice.actions;

export default transportSlice.reducer;
