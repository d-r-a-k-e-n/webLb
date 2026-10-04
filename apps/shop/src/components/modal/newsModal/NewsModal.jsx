import './news-modal.css';
import Close from '../../../../public/icons/x-close.svg?react';
import Button from '../../ui/button/Button';
import FormError from '../../ui/formError/FormError';
import { mailerService } from '../../../services/mailer.service';
import { useToast } from '../../../context/ToastContext';
import { Formik, Form, Field } from 'formik';
import { newsFormSchema } from '../../../validation/formSchemas';

const initialValues = {
  email: '',
};

export default function NewsModal({ isOpen, onClose }) {
  const { showToast } = useToast();

  const onBackdropClick = (event) => {
    if (event.target.classList.contains('news-modal__backdrop')) onClose();
  };

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      await mailerService.sendMail({ email: values.email.trim() });
      showToast({
        type: 'success',
        message: 'You have successfully subscribed to our newsletter.',
      });
      resetForm();
      onClose();
    } catch (error) {
      console.error(error);
      showToast({
        type: 'error',
        message:
          error.response?.data?.message ||
          error.message ||
          'Subscription failed. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="news-modal__backdrop" onClick={onBackdropClick}>
      <div className="news-modal">
        <Button
          variant="icon"
          className="news-modal__close-btn"
          onClick={() => onClose()}
          aria-label="Close modal"
        >
          <Close className="news-modal__icon" />
        </Button>
        <div className="news-modal__bacground-img"></div>
        <div className="news-modal__container">
          <h3 className="news-modal__title">
            Explore our <span className="title-accent">new chocolate</span>{' '}
            first!
          </h3>
          <Formik
            initialValues={initialValues}
            validationSchema={newsFormSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, isSubmitting }) => (
              <Form className="news-modal__form" name="form" noValidate>
                <div className="form-field form-field--news">
                  <label className="news-modal__form-btn">
                    <Field
                      placeholder="Enter your email"
                      className="news-modal__label-input"
                      name="email"
                      type="email"
                      maxLength={100}
                    />
                  </label>
                  <FormError
                    message={touched.email && errors.email ? errors.email : ''}
                  />
                </div>
                <Button
                  variant="primary"
                  className="news-modal__btn"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Submit'}
                </Button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}
