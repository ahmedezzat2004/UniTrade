import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import ListingCard from "../components/ListingCard";

export default function SellerPage() {
  const { id } = useParams();
  const [seller, setSeller] = useState(null);
  useEffect(() => { api.get(`/users/${id}`).then((response) => setSeller(response.data)).catch(() => setSeller(null)); }, [id]);
  if (!seller) return <main className="container">Seller not found</main>;
  return (
    <main className="container">
      <section className="seller-header">{seller.avatarUrl && <img className="avatar-large" src={seller.avatarUrl.startsWith("http") ? seller.avatarUrl : `http://localhost:5000${seller.avatarUrl}`} alt="" />}<div><h1>{seller.name}</h1><p>{seller.university} · {seller.faculty}</p><p>{seller.bio}</p>{seller.phone && <p>{seller.phone}</p>}</div></section>
      <h2>Available listings</h2><div className="listing-grid">{seller.listings?.map((listing) => <ListingCard key={listing._id} listing={{ ...listing, seller: { name: seller.name } }} />)}</div>
    </main>
  );
}
