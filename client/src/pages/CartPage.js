import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, remove, clear } = useCart();
  return (
    <main className="container">
      <div className="section-heading"><h1>My Cart</h1>{items.length > 0 && <button onClick={clear}>Clear cart</button>}</div>
      {items.length === 0 ? <div className="empty-state"><h2>Your cart is empty</h2><Link to="/listings">Browse listings</Link></div> : (
        <div className="cart-list">{items.map((item) => (
          <article className="cart-row" key={item._id}><Link to={`/listings/${item._id}`}><img src={item.images?.[0]?.startsWith("http") ? item.images[0] : `http://localhost:5000${item.images?.[0]}`} alt={item.title} /></Link><div><Link to={`/listings/${item._id}`}><h2>{item.title}</h2></Link><strong>{item.price} EGP</strong><p>{item.condition}</p><p>{item.seller?.name} · {item.seller?.phone || "Contact seller through profile"}</p><button className="secondary-action" onClick={() => remove(item._id)}>Remove</button></div></article>
        ))}</div>
      )}
    </main>
  );
}
