import api from "./api";
export const uploadImage = (file) => {
  const form = new FormData();
  form.append("image", file);
  return api.post("/uploads/image", form);
};
