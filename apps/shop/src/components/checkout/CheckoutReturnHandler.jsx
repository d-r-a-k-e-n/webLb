import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { clearCart } from '../../redux/cartSlice';
import { checkoutService } from '../../services/checkout.service';
import PaymentResultModal from '../modal/paymentResultModal/PaymentResultModal';

export default function CheckoutReturnHandler() {
  const dispatch = useDispatch();
  const [paymentStatus, setPaymentStatus] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const checkoutStatus = params.get('checkout');
    const sessionId = params.get('session_id');

    if (!checkoutStatus) return;

    window.history.replaceState({}, '', window.location.pathname);

    if (checkoutStatus === 'success') {
      dispatch(clearCart());
      setPaymentStatus('success');

      if (sessionId) {
        checkoutService.confirmSession(sessionId).catch((error) => {
          console.error('Failed to save paid order:', error);
        });
      }
    }

    if (checkoutStatus === 'cancel') {
      setPaymentStatus('cancel');
    }
  }, [dispatch]);

  return (
    <PaymentResultModal
      isOpen={Boolean(paymentStatus)}
      status={paymentStatus}
      onClose={() => setPaymentStatus(null)}
    />
  );
}
