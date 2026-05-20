import authReducer, {
  loginRequest,
  loginSuccess,
  loginFailure,
  logout,
  clearError,
} from '../../store/auth/authSlice';

describe('authSlice', () => {
  const initialState = {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  };

  test('should return initial state', () => {
    expect(authReducer(undefined, { type: 'unknown' })).toEqual(
      expect.objectContaining({
        isAuthenticated: false,
        loading: false,
        error: null,
      })
    );
  });

  test('should handle loginRequest', () => {
    const state = authReducer(initialState, loginRequest({ email: 'test@test.com', password: '123456' }));
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  test('should handle loginSuccess', () => {
    const user = { id: 1, name: 'Test User', email: 'test@test.com' };
    const token = 'test-token';

    const state = authReducer(
      { ...initialState, loading: true },
      loginSuccess({ user, token })
    );

    expect(state.loading).toBe(false);
    expect(state.isAuthenticated).toBe(true);
    expect(state.user).toEqual(user);
    expect(state.token).toBe(token);
    expect(state.error).toBeNull();
  });

  test('should handle loginFailure', () => {
    const errorMessage = 'Invalid credentials';

    const state = authReducer(
      { ...initialState, loading: true },
      loginFailure(errorMessage)
    );

    expect(state.loading).toBe(false);
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
    expect(state.token).toBeNull();
    expect(state.error).toBe(errorMessage);
  });

  test('should handle logout', () => {
    const loggedInState = {
      user: { id: 1, name: 'Test' },
      token: 'test-token',
      isAuthenticated: true,
      loading: false,
      error: null,
    };

    const state = authReducer(loggedInState, logout());

    expect(state.user).toBeNull();
    expect(state.token).toBeNull();
    expect(state.isAuthenticated).toBe(false);
  });

  test('should handle clearError', () => {
    const errorState = {
      ...initialState,
      error: 'Some error',
    };

    const state = authReducer(errorState, clearError());
    expect(state.error).toBeNull();
  });
});
