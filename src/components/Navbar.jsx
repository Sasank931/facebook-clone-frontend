import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "white",
        height: "60px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 20px",
        boxShadow: "0 1px 5px rgba(0,0,0,0.1)"
      }}
    >
      {/* Left */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px"
        }}
      >
        <h2
          style={{
            color: "#1877f2",
            fontWeight: "bold"
          }}
        >
          facebook
        </h2>

        <input
          placeholder="Search Facebook"
          style={{
            width: "250px",
            padding: "10px",
            borderRadius: "20px",
            border: "none",
            background: "#f0f2f5"
          }}
        />
      </div>

      {/* Center */}
      <div
        style={{
          display: "flex",
          gap: "30px"
        }}
      >
        <Link to="/home">🏠 Home</Link>
        <Link to="/profile">👤 Profile</Link>
      </div>

      {/* Right */}
      <div>
        <button onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;