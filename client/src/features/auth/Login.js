import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { loginSchema } from "../../utils/validation";
import Toast from "../../components/Toast";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [toast, setToast] = useState(null);
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } =
    useForm({ resolver: zodResolver(loginSchema) });

  async function onSubmit(values) {
    try {
      await login(values);
      navigate(location.state?.from || "/", { replace: true });
    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      setError("password", { message });
      setToast({ message, type: "error" });
    }
  }

  return (
    <div className="auth-page">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <form className="form-card" onSubmit={handleSubmit(onSubmit)}>
        <h1>Welcome back</h1>
        <label>Email<input type="email" {...register("email")} />{errors.email && <small>{errors.email.message}</small>}</label>
        <label>Password<input type="password" {...register("password")} />{errors.password && <small>{errors.password.message}</small>}</label>
        <button className="primary" disabled={isSubmitting}>{isSubmitting ? "Logging in..." : "Log in"}</button>
        <p>New to Campus Market? <Link to="/register">Create an account</Link></p>
      </form>
    </div>
  );
}
