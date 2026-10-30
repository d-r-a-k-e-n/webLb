import { Outlet } from 'react-router-dom';
import Header from './header/Header';
import Footer from './footer/Footer';
import OrderModal from '../modal/orderModal/OrderModal';
import CheckoutReturnHandler from '../checkout/CheckoutReturnHandler';
import { ProductsProvider } from '../../context/ProductsContext';

export default function AppLayout() {
  return (
    <ProductsProvider>
      <CheckoutReturnHandler />
      <Header />
      <Outlet />
      <Footer />
      <OrderModal />
    </ProductsProvider>
  );
}
