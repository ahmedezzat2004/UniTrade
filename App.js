import React, { useState } from "react";
import Register from "./Register";
import Login from "./Login";
import Profile from "./Profile";

export default function App() {
  const [page, setPage] = useState("Register");
  const [profile, setProfile] = useState({
    name: "Demo Student",
    email: "student@example.com",
  });

  return (
    <main>
      <h1>UniTrade</h1>
      <p>Campus Marketplace</p>
      <nav aria-label="Account pages">
        {["Register", "Login", "Profile"].map((name) => (
          <button key={name} aria-pressed={page === name} onClick={() => setPage(name)}>
            {name}
          </button>
        ))}
      </nav>
      {page === "Register" && <Register onRegister={setProfile} />}
      {page === "Login" && <Login />}
      {page === "Profile" && <Profile profile={profile} onSave={setProfile} />}
    </main>
  );
}
