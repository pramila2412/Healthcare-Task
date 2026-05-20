import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { loginRequest, clearError } from '../store/auth/authSlice';
import { Activity, Eye, EyeOff, Loader2, AlertCircle, Mail, Lock } from 'lucide-react';
import './LoginPage.scss';

const validationSchema = Yup.object({
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);
  const [showPassword, setShowPassword] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Clear error on unmount
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
    validationSchema,
    onSubmit: (values) => {
      dispatch(loginRequest(values));
    },
  });

  const isFormValid = formik.isValid && formik.dirty;

  return (
    <div className="login-page">
      {/* Animated background shapes */}
      <div className="login-page__bg">
        <div className="login-page__bg-shape login-page__bg-shape--1" />
        <div className="login-page__bg-shape login-page__bg-shape--2" />
        <div className="login-page__bg-shape login-page__bg-shape--3" />
      </div>

      <div className="login-page__container">
        {/* Left — Branding Panel */}
        <div className="login-page__branding">
          <div className="login-page__branding-content">
            <div className="login-page__logo">
              <div className="login-page__logo-icon">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <span className="login-page__logo-text">AIHealthcare</span>
            </div>
            <h1 className="login-page__branding-title">
              Welcome to your<br />Health Dashboard
            </h1>
            <p className="login-page__branding-subtitle">
              Manage patients, appointments, and analytics — all in one secure platform designed for healthcare professionals.
            </p>
            <div className="login-page__branding-features">
              <div className="login-page__feature">
                <span className="login-page__feature-icon">🔒</span>
                <span>Secure Patient Data</span>
              </div>
              <div className="login-page__feature">
                <span className="login-page__feature-icon">📊</span>
                <span>Real-time Analytics</span>
              </div>
              <div className="login-page__feature">
                <span className="login-page__feature-icon">📱</span>
                <span>Access Anywhere</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right — Login Form */}
        <div className="login-page__form-panel">
          <div className="login-page__form-wrapper">
            {/* Mobile Logo */}
            <div className="login-page__mobile-logo">
              <div className="login-page__logo-icon login-page__logo-icon--small">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="login-page__logo-text login-page__logo-text--small">AIHealthcare</span>
            </div>

            <div className="login-page__form-header">
              <h2 className="login-page__form-title">Sign In</h2>
              <p className="login-page__form-subtitle">
                Enter your credentials to access your dashboard
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <div className="login-page__error" role="alert">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Demo Credentials Info */}
            <div className="login-page__info">
              <p className="login-page__info-title">Demo Credentials</p>
              <p className="login-page__info-text">
                Email: <strong>Sincere@april.biz</strong><br />
                Password: <strong>any 6+ chars</strong>
              </p>
            </div>

            <form onSubmit={formik.handleSubmit} className="login-page__form" noValidate>
              {/* Email Field */}
              <div className="login-page__field">
                <label htmlFor="email" className="login-page__label">
                  Email Address
                </label>
                <div className={`login-page__input-wrapper ${
                  formik.touched.email && formik.errors.email ? 'login-page__input-wrapper--error' : ''
                } ${formik.touched.email && !formik.errors.email ? 'login-page__input-wrapper--valid' : ''}`}>
                  <Mail className="login-page__input-icon" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="login-page__input"
                    disabled={loading}
                  />
                </div>
                {formik.touched.email && formik.errors.email && (
                  <p className="login-page__field-error">{formik.errors.email}</p>
                )}
              </div>

              {/* Password Field */}
              <div className="login-page__field">
                <label htmlFor="password" className="login-page__label">
                  Password
                </label>
                <div className={`login-page__input-wrapper ${
                  formik.touched.password && formik.errors.password ? 'login-page__input-wrapper--error' : ''
                } ${formik.touched.password && !formik.errors.password ? 'login-page__input-wrapper--valid' : ''}`}>
                  <Lock className="login-page__input-icon" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="login-page__input"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="login-page__password-toggle"
                    tabIndex={-1}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {formik.touched.password && formik.errors.password && (
                  <p className="login-page__field-error">{formik.errors.password}</p>
                )}
              </div>

              {/* Remember Me + Forgot Password */}
              <div className="login-page__options">
                <label className="login-page__checkbox-label" htmlFor="rememberMe">
                  <input
                    id="rememberMe"
                    name="rememberMe"
                    type="checkbox"
                    checked={formik.values.rememberMe}
                    onChange={formik.handleChange}
                    className="login-page__checkbox"
                    disabled={loading}
                  />
                  <span className="login-page__checkbox-text">Remember me</span>
                </label>
                <button
                  type="button"
                  className="login-page__forgot-link"
                  onClick={() => navigate('/forgot-password')}
                >
                  Forgot Password?
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!isFormValid || loading}
                className="login-page__submit"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </form>

            <p className="login-page__footer-text">
              Protected by enterprise-grade security
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
