import { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import { Link, useNavigate } from 'react-router-dom';
import '../authPage/authPage.css';
import logo from '../../../public/icons/logo.svg';
import Button from '../../components/ui/button/Button';
import FormError from '../../components/ui/formError/FormError';
import { loginFormSchema } from '../../validation/formSchemas';
import { authService } from '../../services/auth.service';
import { setUserEmail } from '../../utils/authStorage';
import { useToast } from '../../context/ToastContext';

const initialValues = {
  email: '',
  password: '',
};

export default function LoginPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (values, { setSubmitting }) => {
    setSubmitError('');

    try {
      const result = await authService.login({
        email: values.email.trim(),
        password: values.password,
      });

      setUserEmail(result.email);
      showToast({
        type: 'success',
        message: result.message || 'Logged in successfully',
      });
      navigate('/', { replace: true });
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        'Login failed. Please try again.';
      setSubmitError(message);
      showToast({ type: 'error', message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-page__card">
        <img className="auth-page__logo" src={logo} alt="Simply Chocolate" />
        <h1 className="auth-page__title">
          Log <span className="title-accent">in</span>
        </h1>
        <p className="auth-page__subtitle">
          Sign in to browse products and place your order.
        </p>

        <Formik
          initialValues={initialValues}
          validationSchema={loginFormSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form className="auth-page__form" noValidate>
              <div className="form-field auth-page__field">
                <Field
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  className="review-modal__label-input"
                  maxLength={100}
                  autoComplete="email"
                />
                <FormError
                  message={touched.email && errors.email ? errors.email : ''}
                />
              </div>

              <div className="form-field auth-page__field">
                <Field
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  className="review-modal__label-input"
                  maxLength={64}
                  autoComplete="current-password"
                />
                <FormError
                  message={
                    touched.password && errors.password ? errors.password : ''
                  }
                />
              </div>

              {submitError && (
                <p className="auth-page__submit-error" role="alert">
                  {submitError}
                </p>
              )}

              <Button
                variant="primary"
                type="submit"
                className="auth-page__submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Signing in...' : 'Log in'}
              </Button>
            </Form>
          )}
        </Formik>

        <p className="auth-page__footer">
          Don&apos;t have an account?{' '}
          <Link className="auth-page__link" to="/register">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
