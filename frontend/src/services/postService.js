import axios from "axios";

const API_URL = "http://localhost:5000/api/posts";

const getAllPosts = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

// ✅ UBAH NAMA MENJADI getPostById (sesuai yang dipanggil di EditPost)
const getPostById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

const updatePost = async (id, formData) => {
  const token = localStorage.getItem("token");
  const res = await axios.put(`${API_URL}/${id}`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

const createPost = async (formData) => {
  const token = localStorage.getItem("token");
  const res = await axios.post(API_URL, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

// ✅ TAMBAHKAN method delete jika perlu
const deletePost = async (id) => {
  const token = localStorage.getItem("token");
  const res = await axios.delete(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export default {
  getAllPosts,
  getPostById,    // ✅ Gunakan nama ini
  createPost,
  updatePost,
  deletePost,
};