import { Navigate, Outlet } from 'react-router-dom';
import { isAuthenticated } from '../../utils/authStorage';

export default function PublicRoute() {
  if (isAuthenticated()) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
