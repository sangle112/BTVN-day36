import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { loginApi, getProfileApi } from "../api/auth.api";
import { useAuthStore } from "../store/auth.store";
import { setToken } from "../utils/storage";

function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { isAuthenticated, login } = useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  //  Chặn vào /login khi đã đăng nhập
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      //  Login → lấy token
      const { access_token } = await loginApi({ email, password });
      //  LƯU TOKEN (đặt ở đây)
      setToken(access_token);

      // Lấy profile
      const user = await getProfileApi(access_token);

      // Lưu vào Zustand
      login(access_token, user);

      // Redirect
      const continueUrl = searchParams.get("continue");
      navigate(continueUrl || "/", { replace: true });
    } catch (err) {
      console.error(err);
      setError("Email hoặc mật khẩu không đúng");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h1>Login</h1>

      <form onSubmit={handleSubmit} className="login-form">
        <div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
