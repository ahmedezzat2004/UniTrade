import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { UNIVERSITIES } from "../../utils/constants";
import { uploadImage } from "../../services/uploadApi";
import Toast from "../../components/Toast";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [toast, setToast] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(user?.avatarUrl || "");
  const { register, handleSubmit, watch, reset } = useForm({ defaultValues: user || {} });
  const university = watch("university");

  useEffect(() => { if (user) reset(user); }, [user, reset]);

  async function save(values) {
    try {
      const response = await api.put("/users/me", values);
      setUser(response.data);
      setToast({ message: "Profile saved", type: "success" });
    } catch (error) {
      setToast({ message: error.response?.data?.message || "Could not save profile", type: "error" });
    }
  }

  async function changeAvatar(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 2 * 1024 * 1024) {
      setToast({ message: "Choose a JPG, PNG, or WEBP image up to 2 MB", type: "error" });
      return;
    }
    try {
      const response = await uploadImage(file);
      const url = response.data.url;
      setAvatarPreview(url);
      await api.put("/users/me", { avatarUrl: url });
      setUser((current) => ({ ...current, avatarUrl: url }));
      setToast({ message: "Avatar updated", type: "success" });
    } catch (error) {
      setToast({ message: "Avatar upload failed", type: "error" });
    }
  }

  async function changePassword(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      await api.put("/users/me/password", { currentPassword: form.get("currentPassword"), newPassword: form.get("newPassword") });
      event.currentTarget.reset();
      setToast({ message: "Password changed", type: "success" });
    } catch (error) {
      setToast({ message: error.response?.data?.message || "Could not change password", type: "error" });
    }
  }

  return (
    <div className="container profile-layout">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <form className="form-card" onSubmit={handleSubmit(save)}>
        <h1>Profile</h1>
        {avatarPreview && <img className="avatar-large" src={avatarPreview.startsWith("http") ? avatarPreview : `http://localhost:5000${avatarPreview}`} alt="" />}
        <label>Avatar image<input type="file" accept="image/jpeg,image/png,image/webp" onChange={changeAvatar} /></label>
        <label>Name<input {...register("name")} /></label>
        <label>Phone<input {...register("phone")} /></label>
        <label>University<select {...register("university")}><option value="">Select</option>{Object.keys(UNIVERSITIES).map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>Faculty<select {...register("faculty")}><option value="">Select</option>{(UNIVERSITIES[university] || []).map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>Student ID<input {...register("studentId")} /></label>
        <label>Bio<textarea {...register("bio")} maxLength={500} /></label>
        <button className="primary" type="submit">Save profile</button>
      </form>
      <form className="form-card" onSubmit={changePassword}>
        <h2>Change password</h2>
        <label>Current password<input name="currentPassword" type="password" required /></label>
        <label>New password<input name="newPassword" type="password" minLength={8} required /></label>
        <button type="submit">Change password</button>
      </form>
    </div>
  );
}
