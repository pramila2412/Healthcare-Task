import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../../store/auth/authSlice';
import userReducer from '../../store/user/userSlice';
import dashboardReducer from '../../store/dashboard/dashboardSlice';
import { ProtectedRoute } from '../../components/Auth/ProtectedRoute';

function createTestStore(preloadedState = {}) {
  return configureStore({
    reducer: {
      auth: authReducer,
      user: userReducer,
      dashboard: dashboardReducer,
    },
    preloadedState,
  });
}

describe('ProtectedRoute', () => {
  test('redirects to /login when user is not authenticated', () => {
    const store = createTestStore({
      auth: {
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      },
      user: { profile: null, loading: false, error: null },
      dashboard: { analytics: null, appointments: [], recentPatients: [], loading: false, error: null },
    });

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/dashboard']}>
          <Routes>
            <Route path="/login" element={<div>Login Page</div>} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <div>Dashboard Content</div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Login Page')).toBeInTheDocument();
    expect(screen.queryByText('Dashboard Content')).not.toBeInTheDocument();
  });

  test('renders children when user is authenticated', () => {
    const store = createTestStore({
      auth: {
        user: { id: 1, name: 'Test User' },
        token: 'test-token',
        isAuthenticated: true,
        loading: false,
        error: null,
      },
      user: { profile: null, loading: false, error: null },
      dashboard: { analytics: null, appointments: [], recentPatients: [], loading: false, error: null },
    });

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/dashboard']}>
          <Routes>
            <Route path="/login" element={<div>Login Page</div>} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <div>Dashboard Content</div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Dashboard Content')).toBeInTheDocument();
    expect(screen.queryByText('Login Page')).not.toBeInTheDocument();
  });
});
