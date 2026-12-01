import React from "react";
import { Link } from "react-router-dom";

export default function ListingCard({ listing }) {
  const image = listing.images?.[0];
  return (
    <article className="listing-card">
      <Link to={`/listings/${listing._id}`}>
        {image ? <img src={image.startsWith("http") ? image : `http://localhost:5000${image}`} alt={listing.title} /> : <div className="image-placeholder">No image</div>}
      </Link>
      <div className="listing-card-body">
        <Link to={`/listings/${listing._id}`}><h3>{listing.title}</h3></Link>
        <strong>{listing.price} EGP</strong>
        <p>{listing.condition} · ★ {listing.ratingAverage || 0}</p>
        <small>{listing.seller?.name || "Seller"}</small>
      </div>
    </article>
  );
}
