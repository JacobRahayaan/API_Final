import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import postService from "../services/postService";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // === Ambil data post lama ===
  useEffect(() => {
    const loadPost = async () => {
      try {
        const res = await postService.getPostById(id);
        const post = res.data;

        setTitle(post.title);
        setContent(post.content);
        setPreview(post.imageUrl || "");
      } catch (err) {
        setError("Gagal memuat data post.");
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [id]);

  // === Kirim update ke backend ===
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (image) formData.append("image", image);

    try {
      await postService.updatePost(id, formData);
      navigate("/");
    } catch (err) {
      setError("Gagal update post");
    }
  };

  if (loading)
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <p>Loading...</p>
      </div>
    );

  return (
    <div style={{ maxWidth: "600px", margin: "30px auto" }}>
      <h2 style={{ textAlign: "center" }}>Edit Post</h2>

      {error && (
        <p
          style={{
            background: "#ffdddd",
            padding: "10px",
            borderRadius: "6px",
            textAlign: "center",
            color: "red",
          }}
        >
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <label>Judul</label>
        <input
          type="text"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "6px",
            border: "1px solid #ddd",
          }}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Konten</label>
        <textarea
          style={{
            width: "100%",
            padding: "10px",
            height: "150px",
            borderRadius: "6px",
            border: "1px solid #ddd",
            marginBottom: "15px",
          }}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        ></textarea>

        {/* PREVIEW GAMBAR */}
        {preview && (
          <img
            src={preview}
            alt="preview"
            style={{
              width: "100%",
              borderRadius: "8px",
              marginBottom: "15px",
            }}
          />
        )}

        <label>Ganti Gambar (opsional)</label>
        <input
          type="file"
          accept="image/*"
          style={{ marginBottom: "20px" }}
          onChange={(e) => {
            setImage(e.target.files[0]);
            setPreview(URL.createObjectURL(e.target.files[0]));
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "black",
            color: "white",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Simpan Perubahan
        </button>
      </form>
    </div>
  );
}

export default EditPost;
