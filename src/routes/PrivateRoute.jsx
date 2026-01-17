import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";

function PrivateRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuthStore();
  const location = useLocation();

  //  Đang kiểm tra auth (F5 / reload)
  if (isLoading) {
    return <p>Loading...</p>;
  }

  //  Chưa đăng nhập → đá về login + continue
  if (!isAuthenticated) {
    const continueUrl = location.pathname + location.search;
    return (
      <Navigate
        to={`/login?continue=${encodeURIComponent(continueUrl)}`}
        replace
      />
    );
  }

  //  Đã đăng nhập
  return children;
}

export default PrivateRoute;
