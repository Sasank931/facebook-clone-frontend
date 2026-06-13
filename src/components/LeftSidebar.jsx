import Avatar from "./Avatar";

function LeftSidebar() {
  return (
    <div>
      <div
        style={{
          background: "white",
          padding: "15px",
          borderRadius: "10px",
          marginBottom: "15px",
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
        <div
          style={{
            height: "90px",
            background: "#1877f2",
            borderRadius: "10px 10px 0 0",
            marginBottom: "15px"

          }}
        />
          <Avatar name="Yuga" />

          <div>
            <h4>Yuga Sasank</h4>
            <small>Software Developer</small>
          </div>
        </div>
      </div>

      <div
        style={{
          background: "white",
          padding: "15px",
          borderRadius: "10px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
        }}
      >
        <h3>Menu</h3>

        <p>👤 Profile</p>
        <p>👥 Friends</p>
        <p>📸 Photos</p>
        <p>🎥 Videos</p>
        <p>🏠 Groups</p>
        <p>📰 News Feed</p>
      </div>
    </div>
  );
}

export default LeftSidebar;