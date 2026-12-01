import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { registerSchema } from "../../utils/validation";
import { UNIVERSITIES } from "../../utils/constants";
import Toast from "../../components/Toast";

export default function Register() {
  const { register: createAccount } = useAuth();
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);
  const { register, handleSubmit, watch, setError, formState: { errors, isSubmitting } } =
    useForm({ resolver: zodResolver(registerSchema), defaultValues: { university: "", faculty: "" } });
  const university = watch("university");

  async function onSubmit(values) {
    try {
      await createAccount(values);
      navigate("/");
    } catch (error) {
      setError("email", { message: error.response?.data?.message || "Registration failed" });
      setToast({ message: error.response?.data?.message || "Registration failed", type: "error" });
    }
  }

  return (
    <div className="auth-page">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <form className="form-card" onSubmit={handleSubmit(onSubmit)}>
        <h1>Create your account</h1>
        <label>Full name<input {...register("name")} />{errors.name && <small>{errors.name.message}</small>}</label>
        <label>Email<input type="email" {...register("email")} />{errors.email && <small>{errors.email.message}</small>}</label>
        <label>Phone<input placeholder="01xxxxxxxxx" {...register("phone")} />{errors.phone && <small>{errors.phone.message}</small>}</label>
        <label>University<select {...register("university")}><option value="">Select university</option>{Object.keys(UNIVERSITIES).map((value) => <option key={value}>{value}</option>)}</select>{errors.university && <small>{errors.university.message}</small>}</label>
        <label>Faculty<select {...register("faculty")}><option value="">Select faculty</option>{(UNIVERSITIES[university] || []).map((value) => <option key={value}>{value}</option>)}</select>{errors.faculty && <small>{errors.faculty.message}</small>}</label>
        <label>Password<input type="password" {...register("password")} />{errors.password && <small>{errors.password.message}</small>}</label>
        <label>Confirm password<input type="password" {...register("confirmPassword")} />{errors.confirmPassword && <small>{errors.confirmPassword.message}</small>}</label>
        <button className="primary" disabled={isSubmitting}>{isSubmitting ? "Creating..." : "Register"}</button>
      </form>
    </div>
  );
}
