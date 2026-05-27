import { call, put, takeLatest } from 'redux-saga/effects';
import { loginRequest, loginSuccess, loginFailure } from './authSlice';
import { fetchUserRequest } from '../user/userSlice';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * Fetch all users from JSONPlaceholder and match by email.
 * Password is simulated — any password >= 6 chars is accepted for a valid email.
 */
function* handleLogin(action) {
  try {
    const { email, password, rememberMe } = action.payload;

    // Fetch users from JSONPlaceholder API
    const response = yield call(fetch, API_URL);

    if (!response.ok) {
      throw new Error('Unable to reach authentication server. Please try again.');
    }

    const users = yield call([response, 'json']);

    // Find user by email (case-insensitive)
    const matchedUser = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (!matchedUser) {
      throw new Error('No account found with this email address.');
    }

    // Override the user name to 'Anuradha D.'
    matchedUser.name = 'Anuradha D.';

    // Simulate password validation (any password >= 6 chars is accepted)
    if (!password || password.length < 6) {
      throw new Error('Invalid password. Must be at least 6 characters.');
    }

    // Generate a simulated token
    const token = btoa(`${matchedUser.id}:${matchedUser.email}:${Date.now()}`);

    // Persist to localStorage
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_user', JSON.stringify(matchedUser));

    yield put(loginSuccess({ user: matchedUser, token }));

    // Also dispatch to fetch full user details
    yield put(fetchUserRequest(matchedUser.id));
  } catch (error) {
    yield put(loginFailure(error.message || 'Login failed. Please try again.'));
  }
}

export function* watchAuth() {
  yield takeLatest(loginRequest.type, handleLogin);
}
