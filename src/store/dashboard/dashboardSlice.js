import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  analytics: null,
  appointments: [],
  recentPatients: [],
  loading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    fetchDashboardRequest(state) {
      state.loading = true;
      state.error = null;
    },
    fetchDashboardSuccess(state, action) {
      state.loading = false;
      state.analytics = action.payload.analytics;
      state.appointments = action.payload.appointments;
      state.recentPatients = action.payload.recentPatients;
      state.error = null;
    },
    fetchDashboardFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchDashboardRequest, fetchDashboardSuccess, fetchDashboardFailure } = dashboardSlice.actions;
export default dashboardSlice.reducer;
