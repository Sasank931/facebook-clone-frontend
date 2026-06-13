import Avatar from "./Avatar";

function PostCard() {

  const buttonStyle = {
    flex: 1,
    border: "none",
    background: "white",
    padding: "10px",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer"
  };

  return (
    <div
      style={{
        background: "white",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "20px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}
      >
        <Avatar name="Yuga" />

        <div>
          <h4>Yuga Sasank</h4>
          <small>Just now</small>
        </div>
      </div>

      <p style={{ marginTop: "15px" }}>
        Building my Facebook Clone 🚀
      </p>

      <hr />

      <div
        style={{
          display: "flex",
          gap: "10px"
        }}
      >
        <button style={buttonStyle}>
          👍 Like
        </button>

        <button style={buttonStyle}>
          💬 Comment
        </button>

        <button style={buttonStyle}>
          ↗ Share
        </button>
      </div>
    </div>
  );
}

export default PostCard;