import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getListings } from "../services/listingApi";
import { CATEGORIES } from "../utils/constants";
import ListingCard from "../components/ListingCard";

export default function Home() {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  useEffect(() => { getListings({ limit: 8 }).then((response) => setListings(response.data.data)).catch(() => setListings([])); }, []);
  return (
    <main className="container">
      <section className="hero">
        <div><p className="eyebrow">Campus marketplace</p><h1>Find what you need for the next semester.</h1><p>Buy and sell used books, electronics, supplies, and more with other students.</p></div>
        <Link className="primary link-button" to={user ? "/create-listing" : "/register"}>{user ? "Sell an item" : "Join Campus Market"}</Link>
      </section>
      <section><h2>Browse categories</h2><div className="category-grid">{CATEGORIES.map((category) => <Link key={category} to={`/listings?category=${encodeURIComponent(category)}`}>{category}</Link>)}</div></section>
      <section><div className="section-heading"><h2>Latest listings</h2><Link to="/listings">View all</Link></div><div className="listing-grid">{listings.map((listing) => <ListingCard key={listing._id} listing={listing} />)}</div></section>
    </main>
  );
}
