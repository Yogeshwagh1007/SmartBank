// import { createContext, useContext, useMemo, useState } from "react";
// import React from "react";

// const AuthContext = createContext(null);
// const USERS_KEY = "smartbank_users";
// const SESSION_KEY = "smartbank_session";

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(() => {
//     try { return JSON.parse(localStorage.getItem(SESSION_KEY)) || null; }
//     catch { return null; }
//   });

//   const signup = (details) => {
//     const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
//     if (users.some((item) => item.email.toLowerCase() === details.email.toLowerCase())) {
//       return { ok: false, message: "An account with this email already exists." };
//     }
//     const newUser = {
//       name: details.name.trim(),
//       email: details.email.trim().toLowerCase(),
//       mobile: details.mobile.trim()
//     };
//     users.push({ ...newUser, password: details.password });
//     localStorage.setItem(USERS_KEY, JSON.stringify(users));
//     return { ok: true };
//   };

//   const login = (email, password) => {
//     const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
//     const found = users.find((item) =>
//       item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password
//     );
//     if (!found) return { ok: false, message: "Invalid email or password. Please sign up first." };
//     const sessionUser = { name: found.name, email: found.email, mobile: found.mobile };
//     localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
//     setUser(sessionUser);
//     return { ok: true };
//   };

//   const logout = () => {
//     localStorage.removeItem(SESSION_KEY);
//     setUser(null);
//   };

//   const value = useMemo(() => ({ user, signup, login, logout }), [user]);
//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }

// export function useAuth() {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used inside AuthProvider");
//   return context;
// }
import React from "react";
import { createContext, useContext, useMemo, useState } from "react";
import { registerUser, loginUser } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  const signup = async (details) => {
    try {
      const data = await registerUser(details);

      return {
        ok: true,
        data
      };

    } catch (error) {
      return {
        ok: false,
        message: error.message
      };
    }
  };

  const login = async (email, password) => {
    try {
      const data = await loginUser(email, password);

      if (!data?.token) {
        throw new Error("Login response does not contain a token");
      }

      setToken(data.token);

      setUser({
        userId: data.userId,
        name: data.name,
        email: data.email,
        mobile: data.mobile
      });

      return { ok: true };

    } catch (error) {
      return {
        ok: false,
        message: error.message
      };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      signup,
      login,
      logout
    }),
    [user, token]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}