import { createSlice } from '@reduxjs/toolkit';

/**
 * Check localStorage for persisted auth state.
 */
const persistedUser = (() => {
  try {
    const data = localStorage.getItem('auth_user');
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
})();

const persistedToken = localStorage.getItem('auth_token') || null;

const initialState = {
  user: persistedUser,
  token: persistedToken,
  isAuthenticated: !!persistedToken,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginRequest(state, action) {
      state.loading = true;
      state.error = null;
    },
    loginSuccess(state, action) {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
    },
    loginFailure(state, action) {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.error = action.payload;
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem('auth_user');
      localStorage.removeItem('auth_token');
    },
    clearError(state) {
      state.error = null;
    },
  },
});

export const { loginRequest, loginSuccess, loginFailure, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
