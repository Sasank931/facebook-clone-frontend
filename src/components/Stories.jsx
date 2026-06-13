function Stories() {

  const stories = [
    "Yuga",
    "Alex",
    "John",
    "Mike",
    "Sarah"
  ];

  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        marginBottom: "20px",
        overflowX: "auto"
      }}
    >
      {stories.map((story) => (
        <div
          key={story}
          style={{
            minWidth: "120px",
            height: "200px",
            borderRadius: "12px",
            background:
              "linear-gradient(to top, #000000aa, #1877f2)",
            color: "white",
            padding: "10px",
            display: "flex",
            alignItems: "flex-end",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          {story}
        </div>
      ))}
    </div>
  );
}

export default Stories;