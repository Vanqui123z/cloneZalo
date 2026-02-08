import { useState } from "react";
import { authService } from "../../services/auth.service";

export function useRegister() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const register = async (otpSessionToken: string, password: string) => {
    setLoading(true);
    setMessage(null);

    try {
      const res = await authService.register({ otpSessionToken, password });
      console.log("Register response:", res);
      setMessage(res.data.message);
      return res.data;
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Register failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    register,
    loading,
    message,
  };
}
