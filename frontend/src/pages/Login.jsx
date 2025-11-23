import { useState } from "react";
import authService from "../services/authService";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      console.log("🔄 Attempting login...", { email, password });
      
      const res = await authService.login(email, password);
      console.log("✅ Login API response:", res);
      
      // Cek token di localStorage
      const token = localStorage.getItem("token");
      console.log("🔑 Token in localStorage:", token);
      
      if (token) {
        console.log("🚀 Navigating to /");
        navigate("/");
      } else {
        console.log("❌ No token found, login failed");
        setError("Login gagal: Token tidak tersimpan");
      }
    } catch (err) {
      console.error("❌ Login error details:", err);
      console.error("📡 Error response data:", err.response?.data);
      setError(err.response?.data?.message || "Email atau password salah");
    } finally {
      setLoading(false);
    }
  };

  // Test function untuk debug
  const debugAuth = () => {
    const token = localStorage.getItem("token");
    console.log("🔍 Debug Auth - Token:", token);
    console.log("🔍 Debug Auth - Current path:", window.location.pathname);
    alert(`Token: ${token || 'NULL'}\nPath: ${window.location.pathname}`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f4f4f4",
        padding: "20px",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100%",
        height: "100%",
        boxSizing: "border-box"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "400px",
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          margin: "auto"
        }}
      >
        <h2 style={{ 
          textAlign: "center", 
          marginBottom: "20px",
          fontSize: "24px",
          fontWeight: "bold"
        }}>
          Login
        </h2>

        {/* Debug Button */}
        <button 
          type="button" 
          onClick={debugAuth}
          style={{
            background: "#f8f9fa",
            border: "1px solid #dee2e6",
            padding: "8px 16px",
            borderRadius: "6px",
            marginBottom: "15px",
            width: "100%",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
          🐛 Debug Authentication
        </button>

        {error && (
          <p style={{ 
            color: "red", 
            textAlign: "center",
            backgroundColor: "#ffe6e6",
            padding: "10px",
            borderRadius: "6px",
            marginBottom: "15px"
          }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ 
              display: "block", 
              marginBottom: "5px",
              fontWeight: "500"
            }}>
              Email
            </label>
            <input
              type="email"
              placeholder="test@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                fontSize: "14px",
                boxSizing: "border-box",
                transition: "border-color 0.3s",
                opacity: loading ? 0.7 : 1
              }}
              onFocus={(e) => e.target.style.borderColor = "#000"}
              onBlur={(e) => e.target.style.borderColor = "#ddd"}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ 
              display: "block", 
              marginBottom: "5px",
              fontWeight: "500"
            }}>
              Password
            </label>
            <input
              type="password"
              placeholder="123456"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                fontSize: "14px",
                boxSizing: "border-box",
                transition: "border-color 0.3s",
                opacity: loading ? 0.7 : 1
              }}
              onFocus={(e) => e.target.style.borderColor = "#000"}
              onBlur={(e) => e.target.style.borderColor = "#ddd"}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              background: loading ? "#666" : "black",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: loading ? "not-allowed" : "pointer",
              fontWeight: "bold",
              fontSize: "16px",
              transition: "background-color 0.3s"
            }}
            onMouseOver={(e) => !loading && (e.target.style.backgroundColor = "#333")}
            onMouseOut={(e) => !loading && (e.target.style.backgroundColor = "black")}
          >
            {loading ? "🔄 Loading..." : "Login"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "20px" }}>
          Belum punya akun?{" "}
          <a 
            href="/register" 
            style={{ color: "blue", textDecoration: "none" }}
            onClick={(e) => {
              e.preventDefault();
              navigate("/register");
            }}
          >
            Daftar di sini
          </a>
        </p>

        {/* Test Credentials Hint */}
        <div style={{
          marginTop: "15px",
          padding: "10px",
          background: "#f8f9fa",
          borderRadius: "6px",
          fontSize: "12px",
          color: "#666",
          textAlign: "center"
        }}>
          💡 Test credentials: test@example.com / 123456
        </div>
      </div>
    </div>
  );
}

export default Login;