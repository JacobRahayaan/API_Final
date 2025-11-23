import { useState } from "react";
import postService from "../services/postService";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const token = localStorage.getItem("token");
    if (!token) return setError("Harus login dulu!");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (image) formData.append("image", image);

    try {
      await postService.createPost(formData, token);
      navigate("/");
    } catch (err) {
      setError("Gagal membuat postingan");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h2>Buat Post Baru</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Judul</label>
          <input
            type="text"
            value={title}
            placeholder="Judul postingan"
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />
        </div>

        <div>
          <label>Isi Post</label>
          <textarea
            value={content}
            placeholder="Tulis isi postingan..."
            onChange={(e) => setContent(e.target.value)}
            required
            rows="5"
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          ></textarea>
        </div>

        <div>
          <label>Gambar (opsional)</label>
          <input type="file" onChange={handleImage} />

          {preview && (
            <img
              src={preview}
              alt="preview"
              style={{
                width: "100%",
                marginTop: "15px",
                borderRadius: "10px",
              }}
            />
          )}
        </div>

        <button
          type="submit"
          style={{
            marginTop: "20px",
            width: "100%",
            padding: "12px",
            background: "black",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Publish Post
        </button>
      </form>
    </div>
  );
}

export default CreatePost;
