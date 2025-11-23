import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import postService from "../services/postService";

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPost();
  }, []);

  const loadPost = async () => {
    try {
      const res = await postService.getPostById(id);
      setPost(res.data);
    } catch (err) {
      console.log("Gagal memuat detail:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Yakin ingin menghapus postingan ini?");
    if (!confirmDelete) return;

    try {
      await postService.deletePost(id);
      navigate("/");
    } catch (err) {
      alert("Gagal menghapus post");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  if (!post) return <p style={{ textAlign: "center" }}>Post tidak ditemukan</p>;

  const isOwner =
    post.author &&
    post.author._id === localStorage.getItem("userId");

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        background: "white",
        padding: "25px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt="gambar post"
          style={{
            width: "100%",
            height: "350px",
            objectFit: "cover",
            borderRadius: "10px",
            marginBottom: "20px",
          }}
        />
      )}

      <h1 style={{ fontSize: "28px", marginBottom: "10px" }}>{post.title}</h1>

      <p style={{ color: "#666", marginBottom: "20px" }}>
        By: <b>{post.author?.name}</b> •{" "}
        {new Date(post.createdAt).toLocaleDateString()}
      </p>

      <p style={{ lineHeight: "1.7", fontSize: "18px" }}>{post.content}</p>

      {isOwner && (
        <div style={{ marginTop: "30px", display: "flex", gap: "15px" }}>
          <Link
            to={`/edit/${post._id}`}
            style={{
              padding: "10px 20px",
              background: "blue",
              color: "white",
              borderRadius: "6px",
              textDecoration: "none",
            }}
          >
            Edit
          </Link>

          <button
            onClick={handleDelete}
            style={{
              padding: "10px 20px",
              background: "red",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default PostDetail;
