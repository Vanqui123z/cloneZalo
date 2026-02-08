import { useState } from "react";
import { authService } from "../../services/auth.service";

export function useLogin() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const dataLogin = async (phone: string, password: string) => {
    setLoading(true);
    setMessage(null);

    try {
      const res = await authService.login({ phone, password });
      setMessage(res.data.message);
      return res.data;
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Login failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    dataLogin,
    loading,
    message,
  };
}
