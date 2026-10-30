import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Close from '../../../public/icons/x-close.svg?react';
import Button from '../../components/ui/button/Button';
import {
  openCart,
  removeFromCart,
  updateQuantity,
} from '../../redux/actions';
import {
  selectCartItems,
  selectTotalPrice,
} from '../../redux/reducers';
import './cartPage.css';

function formatPrice(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const totalPrice = useSelector(selectTotalPrice);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="cart-page">
      <div className="container cart-page__container">
        <Link to="/products" className="cart-page__back">
          ← Back to catalog
        </Link>

        <h1 className="cart-page__title">
          Shopping <span className="title-accent">cart</span>
        </h1>

        {items.length === 0 ? (
          <div className="cart-page__empty">
            <p className="cart-page__empty-text">Your cart is empty</p>
            <Button variant="primary" onClick={() => navigate('/products')}>
              Browse products
            </Button>
          </div>
        ) : (
          <>
            <ul className="cart-page__list">
              {items.map((item) => (
                <li key={item.cartId} className="cart-page__item">
                  {item.image ? (
                    <img
                      className="cart-page__img"
                      src={item.image}
                      alt={item.name}
                    />
                  ) : (
                    <div className="cart-page__img cart-page__img--placeholder" />
                  )}

                  <div className="cart-page__info">
                    <p className="cart-page__name">{item.name}</p>
                    <p className="cart-page__packaging">
                      {item.giftBox ? 'Gift box' : 'Standard packaging'}
                    </p>
                    <p className="cart-page__price">{formatPrice(item.price)}</p>
                  </div>

                  <div className="cart-page__quantity">
                    <Button
                      variant="icon"
                      className="cart-page__quantity-btn"
                      onClick={() =>
                        dispatch(
                          updateQuantity(item.cartId, item.quantity - 1),
                        )
                      }
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </Button>
                    <span className="cart-page__quantity-value">
                      {item.quantity}
                    </span>
                    <Button
                      variant="icon"
                      className="cart-page__quantity-btn"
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

                  <p className="cart-page__line-total">
                    {formatPrice(item.price * item.quantity)}
                  </p>

                  <Button
                    variant="icon"
                    className="cart-page__remove-btn"
                    onClick={() => dispatch(removeFromCart(item.cartId))}
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <Close className="cart-page__remove-icon" />
                  </Button>
                </li>
              ))}
            </ul>

            <div className="cart-page__footer">
              <div className="cart-page__summary">
                <span className="cart-page__summary-label">Total:</span>
                <span className="cart-page__summary-value">
                  {formatPrice(totalPrice)}
                </span>
              </div>
              <Button
                variant="primary"
                className="cart-page__checkout-btn"
                onClick={() => dispatch(openCart())}
              >
                Proceed to checkout
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
