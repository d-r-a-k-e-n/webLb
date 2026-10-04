import Input from '../../ui/input/Input';
import Button from '../../ui/button/Button';
import FormError from '../../ui/formError/FormError';
import Close from '../../../../public/icons/x-close.svg?react';
import { responseService } from '../../../services/response.service';
import { useToast } from '../../../context/ToastContext';
import { Formik, Form, Field } from 'formik';
import {
  formatPhoneForApi,
  reviewFormSchema,
} from '../../../validation/formSchemas';

import './reviewModal.css';

const initialValues = {
  name: '',
  email: '',
  phone: '',
  text: '',
};

export default function ReviewModal({ isOpen, onClose }) {
  const { showToast } = useToast();

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      await responseService.create({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: formatPhoneForApi(values.phone),
        text: values.text.trim(),
      });
      showToast({
        type: 'success',
        message: 'Your review has been sent successfully. Thank you!',
      });
      resetForm();
      onClose();
    } catch (error) {
      console.error(error);
      showToast({
        type: 'error',
        message:
          error.message || 'Failed to send your review. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="review-modal__backdrop"
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="review-modal">
        <Button
          variant="icon"
          className="review-modal__close-btn"
          onClick={() => onClose()}
          aria-label="Close modal"
        >
          <Close className="review-modal__icon" />
        </Button>
        <div className="review-modal__container">
          <h3 className="review-modal__title">
            leave a review <br className="reviw-modal__br" />
            about <span className="title-accent">our chocolate</span>
          </h3>
          <Formik
            initialValues={initialValues}
            validationSchema={reviewFormSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, isSubmitting }) => (
              <Form className="review-modal__form" name="form" noValidate>
                <div className="form-field">
                  <Field
                    as={Input}
                    placeholder="Name"
                    name="name"
                    type="text"
                    maxLength={50}
                  />
                  <FormError
                    message={touched.name && errors.name ? errors.name : ''}
                  />
                </div>

                <div className="form-field">
                  <Field
                    as={Input}
                    placeholder="Enter your email"
                    name="email"
                    type="email"
                    maxLength={100}
                  />
                  <FormError
                    message={touched.email && errors.email ? errors.email : ''}
                  />
                </div>

                <div className="form-field">
                  <Field
                    as={Input}
                    placeholder="Phone number"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={13}
                  />
                  <FormError
                    message={touched.phone && errors.phone ? errors.phone : ''}
                  />
                </div>

                <div className="form-field">
                  <Field
                    as="textarea"
                    placeholder="Enter text"
                    className="review-modal__form-text"
                    name="text"
                    maxLength={500}
                  />
                  <FormError
                    message={touched.text && errors.text ? errors.text : ''}
                  />
                </div>

                <Button
                  variant="primary"
                  className="review-modal__btn"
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
