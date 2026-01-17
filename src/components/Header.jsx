import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";
import { removeToken } from "../utils/storage";

function Header() {
  const { isAuthenticated, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Xóa token + Zustand
    removeToken();
    logout();

    // Nếu đang ở trang protected → redirect login
    if (location.pathname.startsWith("/user")) {
      const continueUrl = location.pathname + location.search;
      navigate(`/login?continue=${encodeURIComponent(continueUrl)}`, {
        replace: true,
      });
    }
  };

  return (
    <header style={{ marginBottom: 20 }} className="app-header">
      <Link to="/">Home</Link>

      {isAuthenticated ? (
        <>
          {" | "}
          <Link to="/user">User</Link>
          {" | "}
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
          {" | "}
          <Link to="/login">Login</Link>
        </>
      )}
    </header>
  );
}

export default Header;
