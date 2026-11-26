import MainPage from './pages/mainPage';
import ProductsPage from './pages/catalogPage/catalogPage';
import ProductPage from './pages/productPage/productPage';
import CartPage from './pages/cartPage/cartPage';
import OrderModal from './components/modal/orderModal/OrderModal';
import CheckoutReturnHandler from './components/checkout/CheckoutReturnHandler';
import Header from './components/layout/header/Header';
import Footer from './components/layout/footer/Footer';
import ToastContainer from './components/ui/toast/ToastContainer';

import { Provider, useDispatch, useSelector } from 'react-redux';
import { Routes, Route } from 'react-router-dom';
import { store } from './redux/store';
import { removeToast, selectToasts } from './redux/toastSlice';

function AppContent() {
  const dispatch = useDispatch();
  const toasts = useSelector(selectToasts);

  return (
    <>
      <CheckoutReturnHandler />
      <Header />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
      <Footer />
      <OrderModal />
      <ToastContainer
        toasts={toasts}
        onClose={(id) => dispatch(removeToast(id))}
      />
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
