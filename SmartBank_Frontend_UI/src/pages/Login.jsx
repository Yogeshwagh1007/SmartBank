// import { useState } from "react";
// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Eye, EyeOff, LockKeyhole, Mail, ArrowRight } from "lucide-react";
// import AuthShell from "../components/AuthShell";
// import { useAuth } from "../context/AuthContext";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [message, setMessage] = useState("");
//   const [busy, setBusy] = useState(false);
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setMessage("");
//     if (!email.trim() || !password) return setMessage("Please enter your email and password.");
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setMessage("Please enter a valid email address.");
//     setBusy(true);
//     const result = login(email, password);
//     setBusy(false);
//     if (!result.ok) return setMessage(result.message);
//     navigate("/dashboard");
//   };

//   return (
//     <AuthShell title="Welcome Back" subtitle="Login to your account"
//       footer={<>Don't have an account? <Link to="/signup">Sign Up</Link></>}>
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <label className="field-label">Email Address</label>
//         <div className="input-wrap"><Mail size={18} /><input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></div>
//         <label className="field-label">Password</label>
//         <div className="input-wrap"><LockKeyhole size={18} /><input type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /><button className="icon-button" type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
//         {message && <div className="form-message error-message">{message}</div>}
//         <button className="primary-button" type="submit" disabled={busy}>{busy ? "Signing in..." : "Login"} <ArrowRight size={18} /></button>
//       </form>
//       <p className="auth-helper">New to SmartBank? Create a demo account to explore the dashboard.</p>
//     </AuthShell>
//   );
// }

import { useState } from "react";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail, ArrowRight } from "lucide-react";
import AuthShell from "../components/AuthShell";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  setMessage("");

  if (!email.trim() || !password) {
    setMessage("Please enter your email and password.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setMessage("Please enter a valid email address.");
    return;
  }

  setBusy(true);

  try {
    const result = await login(email, password);

    if (!result.ok) {
      setMessage(result.message);
      return;
    }

    navigate("/dashboard");

  } catch (error) {
    setMessage(error.message || "Login failed. Please try again.");

  } finally {
    setBusy(false);
  }
};

  return (
    <AuthShell title="Welcome Back" subtitle="Login to your account"
      footer={<>Don't have an account? <Link to="/signup">Sign Up</Link></>}>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="field-label">Email Address</label>
        <div className="input-wrap"><Mail size={18} /><input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></div>
        <label className="field-label">Password</label>
        <div className="input-wrap"><LockKeyhole size={18} /><input type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /><button className="icon-button" type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
        {message && <div className="form-message error-message">{message}</div>}
        <button className="primary-button" type="submit" disabled={busy}>{busy ? "Signing in..." : "Login"} <ArrowRight size={18} /></button>
      </form>
      <p className="auth-helper">New to SmartBank? Create a demo account to explore the dashboard.</p>
    </AuthShell>
  );
}
