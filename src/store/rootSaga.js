import { all, fork } from 'redux-saga/effects';
import { watchAuth } from './auth/authSaga';
import { watchUser } from './user/userSaga';
import { watchDashboard } from './dashboard/dashboardSaga';

export default function* rootSaga() {
  yield all([
    fork(watchAuth),
    fork(watchUser),
    fork(watchDashboard),
  ]);
}
