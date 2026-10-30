import { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import './orderModal.css';
import Close from '../../../../public/icons/x-close.svg?react';
import Button from '../../ui/button/Button';
import FormError from '../../ui/formError/FormError';
import {
  closeCart,
  removeFromCart,
  updateQuantity,
} from '../../../redux/actions';
import {
  selectCartItems,
  selectIsCartOpen,
  selectTotalPrice,
} from '../../../redux/reducers';
import { useToast } from '../../../context/ToastContext';
import { checkoutService } from '../../../services/checkout.service';
import {
  formatPhoneForApi,
  orderFormSchema,
} from '../../../validation/formSchemas';

function formatPrice(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

const initialValues = {
  name: '',
  surname: '',
  email: '',
  phone: '',
  comment: '',
};

export default function OrderModal() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const isCartOpen = useSelector(selectIsCartOpen);
  const totalPrice = useSelector(selectTotalPrice);
  const [submitError, setSubmitError] = useState('');
  const { showToast } = useToast();

  const onBackdropClick = (event) => {
    if (event.target.classList.contains('order-modal__backdrop')) {
      dispatch(closeCart());
    }
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    setSubmitError('');

    if (items.length === 0) {
      setSubmitError('Your cart is empty');
      setSubmitting(false);
      return;
    }

    const hasInvalidItems = items.some((item) => !item.priceId);

    if (hasInvalidItems) {
      setSubmitError(
        'Please remove old items and add products again before checkout',
      );
      setSubmitting(false);
      return;
    }

    const giftNotes = items
      .filter((item) => item.giftBox)
      .map((item) => `${item.name} ×${item.quantity}`)
      .join('; ');
    const userComment = values.comment.trim();
    const packagingNote = giftNotes
      ? `Gift box: ${giftNotes}`
      : 'Packaging: standard';

    const customer = {
      name: values.name.trim(),
      surname: values.surname.trim(),
      email: values.email.trim(),
      phone: formatPhoneForApi(values.phone),
      comment: [userComment, packagingNote].filter(Boolean).join(' | '),
    };

    try {
      const { url } = await checkoutService.createSession({
        items: items.map(
          ({ id, priceId, quantity, name, price, giftBox }) => ({
            id,
            priceId,
            quantity,
            name,
            price,
            giftBox: Boolean(giftBox),
          }),
        ),
        customer,
        successUrl: `${window.location.origin}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${window.location.origin}/?checkout=cancel`,
      });

      window.location.href = url;
    } catch (error) {
      console.error(error);
      const message =
        error.response?.data?.message ||
        error.message ||
        'Failed to start payment. Please try again.';
      setSubmitError(message);
      showToast({
        type: 'error',
        message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!isCartOpen) return null;

  return (
    <div className="order-modal__backdrop" onClick={onBackdropClick}>
      <div className="order-modal">
        <Button
          variant="icon"
          className="order-modal__close-btn"
          onClick={() => dispatch(closeCart())}
          aria-label="Close cart"
        >
          <Close className="order-modal__icon" />
        </Button>

        <div className="order-modal__container">
          <h3 className="order-modal__title">
            <span className="title-accent">buy </span>&nbsp;now
          </h3>

          <div className="order-modal__cart">
            {items.length === 0 ? (
              <p className="order-modal__empty">Your cart is empty</p>
            ) : (
              <ul className="order-modal__cart-list">
                {items.map((item) => (
                  <li key={item.cartId} className="order-modal__cart-item">
                    <img
                      className="order-modal__cart-img"
                      src={item.image}
                      alt={item.name}
                    />
                    <div className="order-modal__cart-info">
                      <p className="order-modal__cart-name">{item.name}</p>
                      <p className="order-modal__cart-packaging">
                        {item.giftBox ? 'Gift box' : 'Standard packaging'}
                      </p>
                      <p className="order-modal__cart-price">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                    <div className="order-modal__quantity">
                      <Button
                        variant="icon"
                        className="order-modal__quantity-btn"
                        onClick={() =>
                          dispatch(
                            updateQuantity(item.cartId, item.quantity - 1),
                          )
                        }
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        −
                      </Button>
                      <span className="order-modal__quantity-value">
                        {item.quantity}
                      </span>
                      <Button
                        variant="icon"
                        className="order-modal__quantity-btn"
                        onClick={() =>
                          dispatch(
                            updateQuantity(item.cartId, item.quantity + 1),
                          )
                        }
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        +
                      </Button>
                    </div>
                    <p className="order-modal__cart-total">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                    <Button
                      variant="icon"
                      className="order-modal__remove-btn"
                      onClick={() => dispatch(removeFromCart(item.cartId))}
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <Close className="order-modal__remove-icon" />
                    </Button>
                  </li>
                ))}
              </ul>
            )}

            {items.length > 0 && (
              <div className="order-modal__summary">
                <span className="order-modal__summary-label">Total:</span>
                <span className="order-modal__summary-value">
                  {formatPrice(totalPrice)}
                </span>
              </div>
            )}
          </div>

          <Formik
            initialValues={initialValues}
            validationSchema={orderFormSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, isSubmitting }) => (
              <Form className="order-modal__form" noValidate>
                <h4 className="order-modal__form-title">Personal information</h4>
                <fieldset className="order-modal__fieldset">
                  <div className="form-field form-field--inline">
                    <label className="order-modal__form-btn">
                      <Field
                        placeholder="Name"
                        className="order-modal__label-input user-name"
                        name="name"
                        type="text"
                        maxLength={50}
                      />
                    </label>
                    <FormError
                      message={touched.name && errors.name ? errors.name : ''}
                    />
                  </div>
                  <div className="form-field form-field--inline">
                    <label className="order-modal__form-btn">
                      <Field
                        placeholder="Surname"
                        className="order-modal__label-input user-name"
                        name="surname"
                        type="text"
                        maxLength={50}
                      />
                    </label>
                    <FormError
                      message={
                        touched.surname && errors.surname ? errors.surname : ''
                      }
                    />
                  </div>
                </fieldset>
                <h4 className="order-modal__form-title">Email</h4>
                <div className="form-field">
                  <label className="order-modal__form-btn">
                    <Field
                      placeholder="Email"
                      className="order-modal__label-input"
                      name="email"
                      type="email"
                      maxLength={100}
                    />
                  </label>
                  <FormError
                    message={touched.email && errors.email ? errors.email : ''}
                  />
                </div>
                <h4 className="order-modal__form-title">Phone number</h4>
                <div className="form-field">
                  <label className="order-modal__form-btn">
                    <Field
                      placeholder="Phone number"
                      className="order-modal__label-input"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={13}
                    />
                  </label>
                  <FormError
                    message={touched.phone && errors.phone ? errors.phone : ''}
                  />
                </div>
                <h4 className="order-modal__form-title">Comment</h4>
                <div className="form-field">
                  <label className="order-modal__form-btn">
                    <Field
                      as="textarea"
                      placeholder="Enter text"
                      className="order-modal__form-text"
                      name="comment"
                      maxLength={300}
                    />
                  </label>
                  <FormError
                    message={
                      touched.comment && errors.comment ? errors.comment : ''
                    }
                  />
                </div>
                {submitError && (
                  <p className="order-modal__error">{submitError}</p>
                )}
                <Button
                  variant="primary"
                  className="order-modal__btn"
                  type="submit"
                  disabled={isSubmitting || items.length === 0}
                >
                  {isSubmitting
                    ? 'Redirecting to payment...'
                    : 'Pay with Stripe'}
                </Button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}
