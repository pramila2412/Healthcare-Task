import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  profile: null,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    fetchUserRequest(state, action) {
      state.loading = true;
      state.error = null;
    },
    fetchUserSuccess(state, action) {
      state.loading = false;
      state.profile = action.payload;
      state.error = null;
    },
    fetchUserFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    clearUserProfile(state) {
      state.profile = null;
      state.loading = false;
      state.error = null;
    },
    updateUserProfile(state, action) {
      if (!state.profile) {
        state.profile = {};
      }
      state.profile = { ...state.profile, ...action.payload };
    }
  },
});

export const { fetchUserRequest, fetchUserSuccess, fetchUserFailure, clearUserProfile, updateUserProfile } = userSlice.actions;
export default userSlice.reducer;
