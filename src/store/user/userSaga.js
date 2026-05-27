import { call, put, takeLatest } from 'redux-saga/effects';
import { fetchUserRequest, fetchUserSuccess, fetchUserFailure } from './userSlice';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

function* handleFetchUser(action) {
  try {
    const userId = action.payload;
    const response = yield call(fetch, `${API_URL}/${userId}`);

    if (!response.ok) {
      throw new Error('Failed to fetch user profile.');
    }

    const user = yield call([response, 'json']);
    user.name = 'Anuradha D.';
    yield put(fetchUserSuccess(user));
  } catch (error) {
    yield put(fetchUserFailure(error.message || 'Failed to load user data.'));
  }
}

export function* watchUser() {
  yield takeLatest(fetchUserRequest.type, handleFetchUser);
}
