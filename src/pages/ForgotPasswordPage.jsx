import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Activity, Mail, ArrowLeft, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import './LoginPage.scss'; // Reuse login page styles

const validationSchema = Yup.object({
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email is required'),
});

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const formik = useFormik({
    initialValues: {
      email: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setErrorMsg(null);

      try {
        const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
        const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
        const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey || serviceId === 'your_service_id_here') {
          throw new Error("EmailJS is not configured. Please add your credentials to the .env file.");
        }

        const resetLink = `${window.location.origin}/reset-password?token=demo-token`;
        const templateParams = {
          to_email: values.email,
          user_email: values.email,
          email: values.email,
          reset_link: resetLink,
          link: resetLink,
          url: resetLink,
          company: "AIHealthcare",
          company_name: "AIHealthcare"
        };

        await emailjs.send(serviceId, templateId, templateParams, publicKey);
        setSuccess(true);
      } catch (err) {
        console.error('Failed to send email:', err);
        // EmailJS often returns the error message in err.text
        const errorMessage = err.text || err.message || 'Failed to send password reset email. Please try again.';
        setErrorMsg(`Error: ${errorMessage}`);
      } finally {
        setLoading(false);
      }
    },
  });

  const isFormValid = formik.isValid && formik.dirty;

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
              Reset your<br />password
            </h1>
            <p className="login-page__branding-subtitle">
              Don't worry, we'll send you an email with instructions to reset your password.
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
              <h2 className="login-page__form-title">Forgot Password</h2>
              <p className="login-page__form-subtitle">
                Enter your email address to receive a password reset link
              </p>
            </div>

            {/* Error Alert */}
            {errorMsg && (
              <div className="login-page__error mb-4" role="alert">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {success ? (
              <div className="text-center py-8">
                <div className="flex justify-center mb-4">
                  <CheckCircle2 className="w-16 h-16 text-green-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Check your email</h3>
                <p className="text-gray-500 mb-6">
                  We've sent password reset instructions to <strong>{formik.values.email}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="login-page__submit"
                >
                  Back to Login
                </button>
              </div>
            ) : (
              <form onSubmit={formik.handleSubmit} className="login-page__form" noValidate>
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

                <button
                  type="submit"
                  disabled={!isFormValid || loading}
                  className="login-page__submit mt-6"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending reset link...</span>
                    </>
                  ) : (
                    <span>Send Reset Link</span>
                  )}
                </button>

                <div className="mt-6 text-center">
                  <button
                    type="button"
                    onClick={() => navigate('/login')}
                    className="flex items-center justify-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 mx-auto transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to login
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
