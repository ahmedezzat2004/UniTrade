import React, { useState } from "react";

export default function Login() {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    event.currentTarget.reset();
    setMessage("Inputs passed validation. This is a frontend demo.");
  }

  return (
    <form onSubmit={handleSubmit} onInput={() => setMessage("")}>
      <h2>Login</h2>
      <label>Email<input name="email" type="email" autoComplete="username" required /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
      <button type="submit">Log in</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}
