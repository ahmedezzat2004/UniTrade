import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { CATEGORIES, CONDITIONS } from "../utils/constants";
import { createListing, getListing, updateListing } from "../services/listingApi";
import { uploadImage } from "../services/uploadApi";
import ImageUploader from "../components/ImageUploader";
import Toast from "../components/Toast";

export default function ListingForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (!id) return;
    getListing(id).then((response) => {
      reset(response.data);
      setExistingImages(response.data.images || []);
      setPreviews(response.data.images || []);
    }).catch(() => setToast({ message: "Could not load listing", type: "error" }));
  }, [id, reset]);

  async function onSubmit(values) {
    if (!id && files.length === 0) {
      setToast({ message: "Choose at least one image", type: "error" });
      return;
    }
    try {
      let images = existingImages;
      if (files.length) {
        const uploads = await Promise.all(files.map(uploadImage));
        images = uploads.map((response) => response.data.url);
      }
      if (images.length > 3) images = images.slice(0, 3);
      const data = { ...values, price: Number(values.price), images };
      const response = id ? await updateListing(id, data) : await createListing(data);
      navigate(`/listings/${response.data._id}`);
    } catch (error) {
      setToast({ message: error.response?.data?.message || "Could not save listing", type: "error" });
    }
  }

  return (
    <main className="container">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <form className="form-card wide-form" onSubmit={handleSubmit(onSubmit)}>
        <h1>{id ? "Edit listing" : "Create listing"}</h1>
        <label>Title<input {...register("title", { required: "Enter a title", minLength: { value: 3, message: "Minimum 3 characters" } })} />{errors.title && <small>{errors.title.message}</small>}</label>
        <label>Description<textarea {...register("description", { required: "Enter a description", minLength: { value: 10, message: "Minimum 10 characters" } })} />{errors.description && <small>{errors.description.message}</small>}</label>
        <label>Category<select {...register("category", { required: true })}><option value="">Select</option>{CATEGORIES.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>Condition<select {...register("condition", { required: true })}><option value="">Select</option>{CONDITIONS.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>Price (EGP)<input type="number" min="0" step="1" {...register("price", { required: "Enter a price", min: { value: 0, message: "Cannot be negative" } })} />{errors.price && <small>{errors.price.message}</small>}</label>
        {id && previews.length > 0 && <p>Existing images are kept if no new files are chosen.</p>}
        <ImageUploader files={files} previews={previews} setFiles={setFiles} setPreviews={(next) => { setPreviews(next); if (next.length === 0) setExistingImages([]); }} />
        {toast?.type === "error" && <p className="error">{toast.message}</p>}
        <button className="primary" type="submit">{id ? "Save listing" : "Publish listing"}</button>
      </form>
    </main>
  );
}
