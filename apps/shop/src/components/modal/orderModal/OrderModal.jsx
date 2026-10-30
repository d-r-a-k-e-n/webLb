import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import './orderModal.css';
import Close from '../../../../public/icons/x-close.svg?react';
import Button from '../../ui/button/Button';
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

function formatPrice(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function OrderModal() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const isCartOpen = useSelector(selectIsCartOpen);
  const totalPrice = useSelector(selectTotalPrice);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { showToast } = useToast();

  const onBackdropClick = (event) => {
    if (event.target.classList.contains('order-modal__backdrop')) {
      dispatch(closeCart());
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (items.length === 0) {
      setError('Your cart is empty');
      return;
    }

    const hasInvalidItems = items.some((item) => !item.priceId);

    if (hasInvalidItems) {
      setError(
        'Please remove old items and add products again before checkout',
      );
      return;
    }

    const formData = new FormData(event.currentTarget);
    const giftNotes = items
      .filter((item) => item.giftBox)
      .map((item) => `${item.name} ×${item.quantity}`)
      .join('; ');
    const userComment = String(formData.get('text-order') || '').trim();
    const packagingNote = giftNotes
      ? `Gift box: ${giftNotes}`
      : 'Packaging: standard';
    const customer = {
      name: formData.get('name-order'),
      surname: formData.get('surname-order'),
      email: formData.get('email-subscribe'),
      phone: formData.get('phone-order'),
      comment: [userComment, packagingNote].filter(Boolean).join(' | '),
    };

    try {
      setIsSubmitting(true);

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
    } catch (submitError) {
      console.error(submitError);
      const message =
        submitError.response?.data?.message ||
        submitError.message ||
        'Failed to start payment. Please try again.';
      setError(message);
      showToast({
        type: 'error',
        message,
      });
    } finally {
      setIsSubmitting(false);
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

          <form className="order-modal__form" onSubmit={handleSubmit}>
            <h4 className="order-modal__form-title">Personal information</h4>
            <fieldset className="order-modal__fieldset">
              <label className="order-modal__form-btn">
                <input
                  placeholder="Name"
                  className="order-modal__label-input user-name"
                  name="name-order"
                  type="text"
                  required
                />
              </label>
              <label className="order-modal__form-btn">
                <input
                  placeholder="Surname"
                  className="order-modal__label-input user-name"
                  name="surname-order"
                  type="text"
                  required
                />
              </label>
            </fieldset>
            <h4 className="order-modal__form-title">Email</h4>
            <label className="order-modal__form-btn">
              <input
                placeholder="Email"
                className="order-modal__label-input"
                name="email-subscribe"
                type="email"
                pattern="([A-z0-9]+@[a-z]+\.[a-z]{2,3})"
                required
              />
            </label>
            <h4 className="order-modal__form-title">Phone number</h4>
            <label className="order-modal__form-btn">
              <input
                placeholder="Phone number"
                className="order-modal__label-input"
                name="phone-order"
                type="tel"
                pattern="\+[0-9]{12}"
                required
              />
            </label>
            <h4 className="order-modal__form-title">Comment</h4>
            <label className="order-modal__form-btn">
              <textarea
                placeholder="Enter text"
                className="order-modal__form-text"
                name="text-order"
              />
            </label>
            {error && <p className="order-modal__error">{error}</p>}
            <Button
              variant="primary"
              className="order-modal__btn"
              type="submit"
              disabled={isSubmitting || items.length === 0}
            >
              {isSubmitting ? 'Redirecting to payment...' : 'Pay with Stripe'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
