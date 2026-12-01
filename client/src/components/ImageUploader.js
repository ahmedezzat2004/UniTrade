import React from "react";

export default function ImageUploader({ files, previews, setFiles, setPreviews }) {
  function choose(event) {
    const selected = Array.from(event.target.files);
    const valid = [];
    const nextPreviews = [];
    for (const file of selected) {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 2 * 1024 * 1024) continue;
      valid.push(file);
      nextPreviews.push(URL.createObjectURL(file));
    }
    const combinedFiles = [...files, ...valid].slice(0, 3);
    setFiles(combinedFiles);
    setPreviews([...previews, ...nextPreviews].slice(0, 3));
  }
  function remove(index) {
    setFiles(files.filter((_, i) => i !== index));
    setPreviews(previews.filter((_, i) => i !== index));
  }
  return (
    <div>
      <label>Listing images (up to 3)<input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={choose} /></label>
      <div className="preview-grid">{previews.map((src, index) => <div key={src} className="preview"><img src={src} alt={`Preview ${index + 1}`} /><button type="button" onClick={() => remove(index)}>Remove</button></div>)}</div>
    </div>
  );
}
