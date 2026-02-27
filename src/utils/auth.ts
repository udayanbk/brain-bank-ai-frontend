import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

const TOKEN_KEY = "ai_token";

export const setToken = (token: string) => {
  Cookies.set(TOKEN_KEY, token, { expires: 7 });
};

export const getToken = () => {
  return Cookies.get(TOKEN_KEY);
};

export const logout = () => {
  Cookies.remove(TOKEN_KEY);
};

export const getUser = () => {
  const token = getToken();
  if (!token) return null;

  try {
    return jwtDecode<any>(token);
  } catch {
    return null;
  }
};
