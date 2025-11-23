import { useEffect, useState } from "react";
import postService from "../services/postService";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [postToDelete, setPostToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadPosts();
    checkUser();
  }, []);

  const loadPosts = async () => {
    try {
      const res = await postService.getAllPosts();
      setPosts(res.data);
    } catch (err) {
      console.log("Gagal memuat posts:", err);
    } finally {
      setLoading(false);
    }
  };

  const checkUser = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    
    setUser({
      name: "User Test",
      email: "test@example.com"
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
    alert("Logout berhasil!");
  };

  // ✅ MODAL DELETE FUNCTIONS
  const openDeleteModal = (postId, postTitle) => {
    setPostToDelete({ id: postId, title: postTitle });
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setPostToDelete(null);
    setDeleting(false);
  };

  const handleDelete = async () => {
    if (!postToDelete) return;
    
    setDeleting(true);
    try {
      await postService.deletePost(postToDelete.id);
      setPosts(posts.filter((post) => post._id !== postToDelete.id));
      closeDeleteModal();
      alert("✅ Post berhasil dihapus!");
    } catch (err) {
      console.error("Gagal menghapus post:", err);
      alert("❌ Gagal menghapus post: " + (err.response?.data?.message || err.message));
    } finally {
      setDeleting(false);
    }
  };

  // ✅ HANDLE CARD CLICK (mencegah event bubbling)
  const handleCardClick = (e, postId) => {
    e.preventDefault();
    navigate(`/post/${postId}`);
  };

  // ✅ HANDLE BUTTON CLICK (mencegah navigation ketika klik tombol)
  const handleButtonClick = (e, action) => {
    e.stopPropagation(); // Mencegah event bubbling ke card
    action();
  };

  if (loading)
    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#f4f4f4",
        }}
      >
        <p style={{ fontSize: "18px" }}>Loading...</p>
      </div>
    );

  return (
    <>
      {/* ✅ DELETE CONFIRMATION MODAL */}
      {showDeleteModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
            padding: "20px",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "12px",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
              maxWidth: "400px",
              width: "100%",
              textAlign: "center",
            }}
          >
            {/* Warning Icon */}
            <div
              style={{
                width: "60px",
                height: "60px",
                background: "#fee2e2",
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                margin: "0 auto 20px",
                fontSize: "24px",
              }}
            >
              ⚠️
            </div>

            <h3 style={{ margin: "0 0 10px 0", fontSize: "20px", fontWeight: "600" }}>
              Hapus Post?
            </h3>
            
            <p style={{ color: "#666", margin: "0 0 20px 0", lineHeight: "1.5" }}>
              Apakah Anda yakin ingin menghapus post{" "}
              <strong>"{postToDelete?.title}"</strong>? Tindakan ini tidak dapat dibatalkan.
            </p>

            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <button
                onClick={closeDeleteModal}
                disabled={deleting}
                style={{
                  padding: "10px 20px",
                  background: "#6b7280",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: deleting ? "not-allowed" : "pointer",
                  fontWeight: "600",
                  fontSize: "14px",
                  flex: 1,
                  opacity: deleting ? 0.6 : 1,
                }}
              >
                Batal
              </button>
              
              <button
                onClick={handleDelete}
                disabled={deleting}
                style={{
                  padding: "10px 20px",
                  background: deleting ? "#9ca3af" : "#dc2626",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: deleting ? "not-allowed" : "pointer",
                  fontWeight: "600",
                  fontSize: "14px",
                  flex: 1,
                }}
              >
                {deleting ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN DASHBOARD CONTENT */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "#f4f4f4",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "auto",
          padding: "40px 20px",
        }}
      >
        <div style={{ 
          width: "100%", 
          maxWidth: "900px",
          margin: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}>
          {/* ===== HEADER + NAVIGATION ===== */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "30px",
              width: "100%",
              padding: "0 10px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <h2 style={{ 
                fontSize: "28px", 
                fontWeight: "bold",
                margin: 0
              }}>
                Daftar Postingan
              </h2>
              
              {user && (
                <span style={{
                  fontSize: "14px",
                  color: "#666",
                  background: "#e9ecef",
                  padding: "4px 12px",
                  borderRadius: "20px"
                }}>
                  👋 Halo, {user.name}
                </span>
              )}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <Link
                to="/create-post"
                style={{
                  padding: "10px 20px",
                  background: "black",
                  color: "white",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "14px"
                }}
              >
                + Buat Post
              </Link>

              <button
                onClick={handleLogout}
                style={{
                  padding: "10px 20px",
                  background: "#dc3545",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "600",
                  fontSize: "14px",
                  cursor: "pointer",
                  transition: "background-color 0.3s"
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = "#c82333"}
                onMouseOut={(e) => e.target.style.backgroundColor = "#dc3545"}
              >
                🚪 Logout
              </button>
            </div>
          </div>

          {/* ===== JIKA BELUM ADA POST ===== */}
          {posts.length === 0 && (
            <div
              style={{
                textAlign: "center",
                background: "white",
                padding: "60px 40px",
                borderRadius: "10px",
                boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                width: "100%",
                maxWidth: "400px",
              }}
            >
              <p style={{ fontSize: "18px", color: "#666", margin: "0 0 20px 0" }}>
                Belum ada postingan.
              </p>
              <Link
                to="/create-post"
                style={{
                  padding: "10px 20px",
                  background: "black",
                  color: "white",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontWeight: "600",
                }}
              >
                Buat Post Pertama
              </Link>
            </div>
          )}

          {/* ===== LIST POSTS ===== */}
          {posts.length > 0 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
                width: "100%"
              }}
            >
              {posts.map((post) => (
                <div
                  key={post._id}
                  onClick={(e) => handleCardClick(e, post._id)}
                  style={{
                    background: "#fff",
                    padding: "20px",
                    borderRadius: "10px",
                    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    textDecoration: "none",
                    color: "inherit"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.boxShadow = "0 5px 20px rgba(0,0,0,0.15)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 0 10px rgba(0,0,0,0.1)";
                  }}
                >
                  {post.imageUrl && (
                    <img
                      src={post.imageUrl}
                      alt="gambar post"
                      style={{
                        width: "100%",
                        height: "200px",
                        objectFit: "cover",
                        borderRadius: "10px",
                        marginBottom: "15px",
                      }}
                    />
                  )}

                  <h3
                    style={{
                      margin: "0 0 10px 0",
                      fontSize: "20px",
                      fontWeight: "600",
                    }}
                  >
                    {post.title}
                  </h3>

                  <p
                    style={{
                      margin: "0 0 15px 0",
                      color: "#555",
                      lineHeight: "1.5",
                      flex: 1,
                    }}
                  >
                    {post.content.substring(0, 80)}...
                  </p>

                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: "auto"
                  }}>
                    <small style={{ color: "gray", fontSize: "14px" }}>
                      By: {post.author?.name || "Unknown"}
                    </small>
                  </div>

                  {/* ✅ TOMBOL DELETE & EDIT */}
                  <div 
                    style={{ 
                      marginTop: "15px", 
                      display: "flex", 
                      gap: "10px",
                      justifyContent: "flex-end"
                    }}
                    onClick={(e) => e.stopPropagation()} // Mencegah card click ketika klik tombol
                  >
                    <button
                      onClick={(e) => handleButtonClick(e, () => openDeleteModal(post._id, post.title))}
                      style={{
                        padding: "8px 12px",
                        background: "#dc3545",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontSize: "14px",
                        fontWeight: "600",
                        transition: "background-color 0.3s"
                      }}
                      onMouseOver={(e) => e.target.style.backgroundColor = "#c82333"}
                      onMouseOut={(e) => e.target.style.backgroundColor = "#dc3545"}
                    >
                      🗑️ Hapus
                    </button>

                    <Link
                      to={`/edit/${post._id}`}
                      onClick={(e) => e.stopPropagation()} // Mencegah card click ketika klik edit
                      style={{
                        padding: "8px 12px",
                        background: "#007bff",
                        color: "white",
                        borderRadius: "6px",
                        textDecoration: "none",
                        fontSize: "14px",
                        fontWeight: "600",
                        transition: "background-color 0.3s"
                      }}
                      onMouseOver={(e) => e.target.style.backgroundColor = "#0056b3"}
                      onMouseOut={(e) => e.target.style.backgroundColor = "#007bff"}
                    >
                      ✏️ Edit
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Dashboard;