import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { Activity, Lock, Eye, EyeOff, Loader2, CheckCircle2 } from 'lucide-react';
import './LoginPage.scss'; // Reuse login page styles

const validationSchema = Yup.object({
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm Password is required'),
});

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      password: '',
      confirmPassword: '',
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      // Simulate API call to reset password
      setTimeout(() => {
        setLoading(false);
        setSuccess(true);
      }, 1500);
    },
  });

  const isFormValid = formik.isValid && formik.dirty;

  // If there's no token in the URL, we shouldn't allow resetting
  if (!token && !success) {
    return (
      <div className="login-page">
        <div className="login-page__container flex items-center justify-center min-h-screen w-full">
          <div className="text-center p-8 bg-white rounded-xl shadow-lg max-w-md w-full z-10">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Invalid Reset Link</h2>
            <p className="text-gray-600 mb-6">This password reset link is invalid or has expired.</p>
            <button onClick={() => navigate('/forgot-password')} className="login-page__submit">
              Request New Link
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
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
              Create new<br />password
            </h1>
            <p className="login-page__branding-subtitle">
              Your new password must be different from previous used passwords.
            </p>
          </div>
        </div>

        {/* Right — Form Panel */}
        <div className="login-page__form-panel">
          <div className="login-page__form-wrapper">
            <div className="login-page__mobile-logo">
              <div className="login-page__logo-icon login-page__logo-icon--small">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="login-page__logo-text login-page__logo-text--small">AIHealthcare</span>
            </div>

            <div className="login-page__form-header">
              <h2 className="login-page__form-title">Reset Password</h2>
              <p className="login-page__form-subtitle">
                Please enter your new password below.
              </p>
            </div>

            {success ? (
              <div className="text-center py-8">
                <div className="flex justify-center mb-4">
                  <CheckCircle2 className="w-16 h-16 text-green-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Password Reset Successful</h3>
                <p className="text-gray-500 mb-6">
                  Your password has been successfully reset. You can now log in with your new password.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="login-page__submit"
                >
                  Go to Login
                </button>
              </div>
            ) : (
              <form onSubmit={formik.handleSubmit} className="login-page__form" noValidate>
                {/* New Password Field */}
                <div className="login-page__field">
                  <label htmlFor="password" className="login-page__label">
                    New Password
                  </label>
                  <div className={`login-page__input-wrapper ${
                    formik.touched.password && formik.errors.password ? 'login-page__input-wrapper--error' : ''
                  } ${formik.touched.password && !formik.errors.password ? 'login-page__input-wrapper--valid' : ''}`}>
                    <Lock className="login-page__input-icon" />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter new password"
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

                {/* Confirm Password Field */}
                <div className="login-page__field">
                  <label htmlFor="confirmPassword" className="login-page__label">
                    Confirm Password
                  </label>
                  <div className={`login-page__input-wrapper ${
                    formik.touched.confirmPassword && formik.errors.confirmPassword ? 'login-page__input-wrapper--error' : ''
                  } ${formik.touched.confirmPassword && !formik.errors.confirmPassword ? 'login-page__input-wrapper--valid' : ''}`}>
                    <Lock className="login-page__input-icon" />
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm new password"
                      value={formik.values.confirmPassword}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className="login-page__input"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="login-page__password-toggle"
                      tabIndex={-1}
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                    <p className="login-page__field-error">{formik.errors.confirmPassword}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!isFormValid || loading}
                  className="login-page__submit mt-6"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Resetting password...</span>
                    </>
                  ) : (
                    <span>Reset Password</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
