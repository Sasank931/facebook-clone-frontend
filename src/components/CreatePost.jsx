import Avatar from "./Avatar";

function CreatePost() {
  return (
    <div
      style={{
        background: "white",
        borderRadius: "12px",
        padding: "15px",
        marginBottom: "20px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "10px",
          alignItems: "center"
        }}
      >
        <Avatar name="Yuga" />

        <input
          placeholder="What's on your mind, Yuga?"
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: "25px",
            border: "none",
            background: "#f0f2f5",
            outline: "none"
          }}
        />
      </div>

      <hr
        style={{
          margin: "15px 0"
        }}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-around"
        }}
      >
        <button
          style={{
            border: "none",
            background: "white",
            fontWeight: "bold"
          }}
        >
          📹 Live Video
        </button>

        <button
          style={{
            border: "none",
            background: "white",
            fontWeight: "bold"
          }}
        >
          📷 Photo
        </button>

        <button
          style={{
            border: "none",
            background: "white",
            fontWeight: "bold"
          }}
        >
          😊 Feeling
        </button>
      </div>
    </div>
  );
}

export default CreatePost;