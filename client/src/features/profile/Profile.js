import React, { useState } from "react";

export default function Profile({ profile, onSave }) {
  const [name, setName] = useState(profile.name);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) {
      setMessage("Enter a name.");
      return;
    }
    setName(name.trim());
    onSave({ ...profile, name: name.trim() });
    setMessage("Changes saved for this session.");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Profile</h2>
      <p>Current name: {profile.name}</p>
      <p>Email: {profile.email}</p>
      <label>Edit name<input value={name} onChange={(event) => {
        setName(event.target.value);
        setMessage("");
      }} required /></label>
      <button type="submit">Save changes</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}
