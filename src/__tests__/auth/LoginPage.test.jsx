import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../../store/auth/authSlice';
import userReducer from '../../store/user/userSlice';
import dashboardReducer from '../../store/dashboard/dashboardSlice';
import { LoginPage } from '../../pages/LoginPage';

// Helper to create a test store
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

// Helper to render with providers
function renderWithProviders(ui, { store = createTestStore(), ...options } = {}) {
  function Wrapper({ children }) {
    return (
      <Provider store={store}>
        <BrowserRouter>{children}</BrowserRouter>
      </Provider>
    );
  }
  return { ...render(ui, { wrapper: Wrapper, ...options }), store };
}

describe('LoginPage', () => {
  test('renders login form with all required elements', () => {
    renderWithProviders(<LoginPage />);

    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/remember me/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  test('sign in button is disabled when form is empty', () => {
    renderWithProviders(<LoginPage />);

    const submitButton = screen.getByRole('button', { name: /sign in/i });
    expect(submitButton).toBeDisabled();
  });

  test('shows email validation error for invalid email', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LoginPage />);

    const emailInput = screen.getByLabelText(/email address/i);
    await user.type(emailInput, 'invalid-email');
    await user.tab(); // trigger blur

    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    });
  });

  test('shows password validation error for short password', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LoginPage />);

    const passwordInput = screen.getByLabelText(/^password$/i);
    await user.type(passwordInput, 'abc');
    await user.tab();

    await waitFor(() => {
      expect(screen.getByText(/password must be at least 6 characters/i)).toBeInTheDocument();
    });
  });

  test('toggles password visibility', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LoginPage />);

    const passwordInput = screen.getByLabelText(/^password$/i);
    expect(passwordInput).toHaveAttribute('type', 'password');

    const toggleButton = screen.getByRole('button', { name: /show password/i });
    await user.click(toggleButton);

    expect(passwordInput).toHaveAttribute('type', 'text');
  });

  test('enables submit button when form is valid', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LoginPage />);

    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/^password$/i);

    await user.type(emailInput, 'Sincere@april.biz');
    await user.type(passwordInput, 'password123');

    await waitFor(() => {
      const submitButton = screen.getByRole('button', { name: /sign in/i });
      expect(submitButton).not.toBeDisabled();
    });
  });

  test('dispatches loginRequest on form submit', async () => {
    const user = userEvent.setup();
    const store = createTestStore();
    const dispatchSpy = jest.spyOn(store, 'dispatch');

    renderWithProviders(<LoginPage />, { store });

    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/^password$/i);

    await user.type(emailInput, 'Sincere@april.biz');
    await user.type(passwordInput, 'password123');

    const submitButton = screen.getByRole('button', { name: /sign in/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(dispatchSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'auth/loginRequest',
          payload: expect.objectContaining({
            email: 'Sincere@april.biz',
            password: 'password123',
          }),
        })
      );
    });
  });

  test('displays error message when login fails', () => {
    const store = createTestStore({
      auth: {
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: 'No account found with this email address.',
      },
      user: { profile: null, loading: false, error: null },
      dashboard: { analytics: null, appointments: [], recentPatients: [], loading: false, error: null },
    });

    renderWithProviders(<LoginPage />, { store });

    expect(screen.getByText(/no account found with this email address/i)).toBeInTheDocument();
  });

  test('shows loading state during authentication', () => {
    const store = createTestStore({
      auth: {
        user: null,
        token: null,
        isAuthenticated: false,
        loading: true,
        error: null,
      },
      user: { profile: null, loading: false, error: null },
      dashboard: { analytics: null, appointments: [], recentPatients: [], loading: false, error: null },
    });

    renderWithProviders(<LoginPage />, { store });

    expect(screen.getByText(/signing in/i)).toBeInTheDocument();
  });
});
