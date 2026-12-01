import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  return (
    <header className="navbar">
      <Link className="brand" to="/">Campus Market</Link>
      <nav>
        <NavLink to="/listings">Listings</NavLink>
        {user ? (
          <>
            <NavLink to="/create-listing">Sell</NavLink>
            <NavLink to="/my-listings">My Listings</NavLink>
            <NavLink to="/cart">Cart <span className="badge">{items.length}</span></NavLink>
            <NavLink to="/profile">Profile</NavLink>
            <button className="link-button" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register" className="nav-button">Register</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
