import { useEffect } from "react";
import { getProfileApi } from "../api/auth.api";
import { useAuthStore } from "../store/auth.store";
import { getToken, removeToken } from "../utils/storage";

export function useAuthInit() {
  const { restoreAuth, logout, setLoading } = useAuthStore();

  useEffect(() => {
    const initAuth = async () => {
      const token = getToken();

      if (!token) {
        logout();
        return;
      }

      try {
        const user = await getProfileApi(token);
        restoreAuth(token, user);
      } catch (error) {
        console.error(error);
        removeToken();
        logout();
      }
    };

    setLoading(true);
    initAuth();
  }, [restoreAuth, logout, setLoading]);
}
