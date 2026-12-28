// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { UserRound, Mail, Phone, LockKeyhole, Eye, EyeOff, ArrowRight } from "lucide-react";
// import AuthShell from "../components/AuthShell";
// import { useAuth } from "../context/AuthContext";

// export default function Signup() {
//   const [form, setForm] = useState({ name: "", email: "", mobile: "", password: "", confirmPassword: "" });
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [message, setMessage] = useState("");
//   const [busy, setBusy] = useState(false);
//   const { signup } = useAuth();
//   const navigate = useNavigate();

//   const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setMessage("");
//     if (Object.values(form).some((value) => !value.trim())) return setMessage("Please complete all fields.");
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setMessage("Please enter a valid email address.");
//     if (!/^[6-9]\d{9}$/.test(form.mobile)) return setMessage("Enter a valid 10-digit Indian mobile number.");
//     if (form.password.length < 8) return setMessage("Password must be at least 8 characters.");
//     if (form.password !== form.confirmPassword) return setMessage("Passwords do not match.");
//     const result = signup(form);
//     if (!result.ok) return setMessage(result.message);
//     navigate("/", { state: { notice: "Account created. Please login." } });
//   };

//   return (
//     <AuthShell title="Create Account" subtitle="Join SmartBank today"
//       footer={<>Already have an account? <Link to="/">Login</Link></>}>
//       <form className="auth-form signup-form" onSubmit={handleSubmit}>
//         <div className="input-wrap"><UserRound size={18} /><input name="name" placeholder="Full Name" value={form.name} onChange={update} autoComplete="name" /></div>
//         <div className="input-wrap"><Mail size={18} /><input name="email" type="email" placeholder="Email Address" value={form.email} onChange={update} autoComplete="email" /></div>
//         <div className="input-wrap"><Phone size={18} /><input name="mobile" inputMode="numeric" maxLength="10" placeholder="Mobile Number" value={form.mobile} onChange={update} autoComplete="tel" /></div>
//         <div className="input-wrap"><LockKeyhole size={18} /><input name="password" type={showPassword ? "text" : "password"} placeholder="Password (8+ characters)" value={form.password} onChange={update} autoComplete="new-password" /><button className="icon-button" type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
//         <div className="input-wrap"><LockKeyhole size={18} /><input name="confirmPassword" type={showConfirm ? "text" : "password"} placeholder="Confirm Password" value={form.confirmPassword} onChange={update} autoComplete="new-password" /><button className="icon-button" type="button" onClick={() => setShowConfirm(!showConfirm)} aria-label="Toggle confirm password visibility">{showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
//         {message && <div className="form-message error-message">{message}</div>}
//         <button className="primary-button" type="submit">Create Account <ArrowRight size={18} /></button>
//       </form>
//     </AuthShell>
//   );
// }

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserRound, Mail, Phone, LockKeyhole, Eye, EyeOff, ArrowRight } from "lucide-react";
import AuthShell from "../components/AuthShell";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", mobile: "", password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
  e.preventDefault();
  setMessage("");

  if (Object.values(form).some((value) => !value.trim())) {
    return setMessage("Please complete all fields.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    return setMessage("Please enter a valid email address.");
  }

  if (!/^[6-9]\d{9}$/.test(form.mobile)) {
    return setMessage("Enter a valid 10-digit Indian mobile number.");
  }

  if (form.password.length < 8) {
    return setMessage("Password must be at least 8 characters.");
  }

  if (form.password !== form.confirmPassword) {
    return setMessage("Passwords do not match.");
  }

  setBusy(true);

  try {
    const result = await signup(form);

    if (!result.ok) {
      setMessage(result.message);
      return;
    }

    navigate("/", {
      state: {
        notice: "Account created. Please login."
      }
    });

  } catch (error) {
    setMessage(error.message || "Registration failed.");

  } finally {
    setBusy(false);
  }
};

  return (
    <AuthShell title="Create Account" subtitle="Join SmartBank today"
      footer={<>Already have an account? <Link to="/">Login</Link></>}>
      <form className="auth-form signup-form" onSubmit={handleSubmit}>
        <div className="input-wrap"><UserRound size={18} /><input name="name" placeholder="Full Name" value={form.name} onChange={update} autoComplete="name" /></div>
        <div className="input-wrap"><Mail size={18} /><input name="email" type="email" placeholder="Email Address" value={form.email} onChange={update} autoComplete="email" /></div>
        <div className="input-wrap"><Phone size={18} /><input name="mobile" inputMode="numeric" maxLength="10" placeholder="Mobile Number" value={form.mobile} onChange={update} autoComplete="tel" /></div>
        <div className="input-wrap"><LockKeyhole size={18} /><input name="password" type={showPassword ? "text" : "password"} placeholder="Password (8+ characters)" value={form.password} onChange={update} autoComplete="new-password" /><button className="icon-button" type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
        <div className="input-wrap"><LockKeyhole size={18} /><input name="confirmPassword" type={showConfirm ? "text" : "password"} placeholder="Confirm Password" value={form.confirmPassword} onChange={update} autoComplete="new-password" /><button className="icon-button" type="button" onClick={() => setShowConfirm(!showConfirm)} aria-label="Toggle confirm password visibility">{showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
        {message && <div className="form-message error-message">{message}</div>}
        <button className="primary-button" type="submit" disabled={busy}>
         {busy ? "Creating Account..." : "Create Account"}
         <ArrowRight size={18} />
        </button>

      </form>
    </AuthShell>
  );
}
