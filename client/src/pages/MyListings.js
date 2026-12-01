import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getListings, updateListing, deleteListing } from "../services/listingApi";
import Modal from "../components/Modal";

export default function MyListings() {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [deleteId, setDeleteId] = useState(null);
  useEffect(() => {
    if (user) getListings({ seller: user._id, status: "all" }).then((response) => setListings(response.data.data));
  }, [user]);
  async function markSold(id) {
    await updateListing(id, { status: "sold" });
    setListings((current) => current.map((item) => item._id === id ? { ...item, status: "sold" } : item));
  }
  async function remove() {
    await deleteListing(deleteId);
    setListings((current) => current.filter((item) => item._id !== deleteId));
    setDeleteId(null);
  }
  return (
    <main className="container">
      <div className="section-heading"><h1>My Listings</h1><Link className="primary" to="/create-listing">Create listing</Link></div>
      {listings.length === 0 && <p>No listings yet.</p>}
      <div className="table-card">
        {listings.map((listing) => <article className="listing-row" key={listing._id}><div><strong>{listing.title}</strong><p>{listing.price} EGP · {listing.status}</p></div><div className="actions"><Link to={`/edit-listing/${listing._id}`}>Edit</Link>{listing.status === "available" && <button onClick={() => markSold(listing._id)}>Mark as sold</button>}<button onClick={() => setDeleteId(listing._id)}>Delete</button></div></article>)}
      </div>
      <Modal open={!!deleteId} title="Delete this listing?" onClose={() => setDeleteId(null)}><p>It will also remove its reviews and cart references.</p><div className="actions"><button onClick={remove}>Delete</button><button onClick={() => setDeleteId(null)}>Cancel</button></div></Modal>
    </main>
  );
}
