import React, { useState } from "react";

export default function Register({ onRegister }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = fields.get("name").trim();
    const email = fields.get("email").trim();

    if (!name) {
      setError(true);
      setMessage("Enter your full name.");
      return;
    }
    if (fields.get("password") !== fields.get("confirmPassword")) {
      setError(true);
      setMessage("Passwords do not match.");
      return;
    }

    onRegister({ name, email });
    event.currentTarget.reset();
    setError(false);
    setMessage("Form accepted. You can view your details in Profile.");
  }

  return (
    <form onSubmit={handleSubmit} onInput={() => setMessage("")}>
      <h2>Register</h2>
      <label>Full name<input name="name" autoComplete="name" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label>Password<input name="password" type="password" autoComplete="new-password" minLength={6} required /></label>
      <label>Confirm password<input name="confirmPassword" type="password" autoComplete="new-password" required /></label>
      <button type="submit">Register</button>
      {message && <p role={error ? "alert" : "status"}>{message}</p>}
    </form>
  );
}
