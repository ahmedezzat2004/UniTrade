import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getListing, deleteListing } from "../services/listingApi";
import { getReviews, createReview, updateReview, deleteReview } from "../services/reviewApi";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import Modal from "../components/Modal";
import Toast from "../components/Toast";

export default function ListingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, add } = useCart();
  const [listing, setListing] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [confirm, setConfirm] = useState(false);
  const [toast, setToast] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [editingReview, setEditingReview] = useState(null);
  const [editComment, setEditComment] = useState("");
  const [editRating, setEditRating] = useState(5);

  useEffect(() => {
    setActiveImage(0);
    getListing(id).then((response) => setListing(response.data)).catch(() => setListing(null));
    getReviews(id).then((response) => setReviews(response.data)).catch(() => setReviews([]));
  }, [id]);

  async function submitReview(event) {
    event.preventDefault();
    try {
      await createReview(id, { rating, comment });
      const response = await getReviews(id);
      setReviews(response.data);
      setComment("");
      setToast({ message: "Review added", type: "success" });
    } catch (error) {
      setToast({ message: error.response?.data?.message || "Could not add review", type: "error" });
    }
  }

  async function removeReview(reviewId) {
    await deleteReview(reviewId);
    setReviews((current) => current.filter((review) => review._id !== reviewId));
  }

  async function saveReview(reviewId) {
    await updateReview(reviewId, { rating: editRating, comment: editComment });
    const response = await getReviews(id);
    setReviews(response.data);
    setEditingReview(null);
  }

  async function removeListing() {
    await deleteListing(id);
    navigate("/my-listings");
  }

  if (!listing) return <main className="container">Loading...</main>;
  const ownerOrModerator = user && (listing.seller._id === user._id || user.role === "moderator");
  const inCart = items.some((item) => item._id === listing._id);
  const images = listing.images || [];
  const showPreviousImage = () => setActiveImage((current) => (current - 1 + images.length) % images.length);
  const showNextImage = () => setActiveImage((current) => (current + 1) % images.length);
  return (
    <main className="container detail-layout">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <section>
        <div className="gallery" role="group" aria-label="Product images">
          {images.length > 0 ? (
            <img
              key={images[activeImage]}
              src={images[activeImage].startsWith("http") ? images[activeImage] : `http://localhost:5000${images[activeImage]}`}
              alt={`${listing.title}, ${activeImage + 1} of ${images.length}`}
            />
          ) : (
            <div className="image-placeholder">No image available</div>
          )}
          {images.length > 1 && (
            <>
              <button type="button" className="gallery-arrow previous" aria-label="Previous image" onClick={showPreviousImage}>‹</button>
              <button type="button" className="gallery-arrow next" aria-label="Next image" onClick={showNextImage}>›</button>
              <div className="gallery-controls">
                <div className="gallery-dots" aria-label="Choose an image">
                  {images.map((image, index) => (
                    <button
                      type="button"
                      key={`${image}-${index}`}
                      className={index === activeImage ? "active" : ""}
                      aria-label={`Show image ${index + 1}`}
                      aria-pressed={index === activeImage}
                      onClick={() => setActiveImage(index)}
                    />
                  ))}
                </div>
                <span className="gallery-counter">{activeImage + 1} / {images.length}</span>
              </div>
            </>
          )}
        </div>
      </section>
      <section className="detail-info">
        <p className="eyebrow">{listing.category} · {listing.condition}</p>
        <h1>{listing.title}</h1>
        <h2>{listing.price} EGP</h2>
        <p>{listing.description}</p>
        <p>★ {listing.ratingAverage || 0} ({listing.ratingCount || 0} reviews)</p>
        <Link to={`/sellers/${listing.seller._id}`}>Seller: {listing.seller.name}</Link>
        {user && !inCart && listing.seller._id !== user._id && <button className="primary" onClick={() => add(listing._id).then(() => setToast({ message: "Added to cart", type: "success" }))}>Add to Cart</button>}
        {inCart && <button disabled>In cart</button>}
        {ownerOrModerator && <div className="actions"><Link to={`/edit-listing/${listing._id}`}>Edit</Link><button onClick={() => setConfirm(true)}>Delete</button></div>}
      </section>
      <section className="reviews-section">
        <h2>Reviews</h2>
        {reviews.length === 0 && <p>No reviews yet.</p>}
        {reviews.map((review) => (
          <article className="review" key={review._id}>
            <strong>{review.user?.name}</strong><span> ★ {review.rating}</span><p>{review.comment}</p>
            {user && (review.user._id === user._id || user.role === "moderator") && (
              <div className="actions">
                {review.user._id === user._id && <button onClick={() => { setEditingReview(review._id); setEditRating(review.rating); setEditComment(review.comment || ""); }}>Edit</button>}
                <button onClick={() => removeReview(review._id)}>Delete</button>
              </div>
            )}
            {editingReview === review._id && <div className="form-card"><label>Rating<select value={editRating} onChange={(event) => setEditRating(Number(event.target.value))}>{[1,2,3,4,5].map((value) => <option key={value}>{value}</option>)}</select></label><label>Comment<textarea value={editComment} maxLength={500} onChange={(event) => setEditComment(event.target.value)} /></label><button onClick={() => saveReview(review._id)}>Save review</button></div>}
          </article>
        ))}
        {user && listing.seller._id !== user._id && <form className="form-card" onSubmit={submitReview}><h3>Write a review</h3><label>Rating<select value={rating} onChange={(event) => setRating(Number(event.target.value))}>{[1,2,3,4,5].map((value) => <option key={value} value={value}>{value}</option>)}</select></label><label>Comment<textarea value={comment} maxLength={500} onChange={(event) => setComment(event.target.value)} /></label><button type="submit">Submit review</button></form>}
      </section>
      <Modal open={confirm} title="Delete this listing?" onClose={() => setConfirm(false)}><p>This cannot be undone.</p><div className="actions"><button onClick={removeListing}>Delete</button><button onClick={() => setConfirm(false)}>Cancel</button></div></Modal>
    </main>
  );
}
