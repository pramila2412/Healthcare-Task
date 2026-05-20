import { call, put, takeLatest, delay } from 'redux-saga/effects';
import { fetchDashboardRequest, fetchDashboardSuccess, fetchDashboardFailure } from './dashboardSlice';
import dummyData from '../../data/dummy.json';

function* handleFetchDashboard() {
  try {
    // Simulate API delay for loading states
    yield delay(600);

    // Use dummy data — can be replaced with real API calls later
    yield put(fetchDashboardSuccess({
      analytics: dummyData.analytics,
      appointments: dummyData.upcomingAppointments,
      recentPatients: dummyData.recentPatients,
    }));
  } catch (error) {
    yield put(fetchDashboardFailure(error.message || 'Failed to load dashboard data.'));
  }
}

export function* watchDashboard() {
  yield takeLatest(fetchDashboardRequest.type, handleFetchDashboard);
}
