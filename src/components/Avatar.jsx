function Avatar({ name, size = 50 }) {

  const letter =
    name?.charAt(0)?.toUpperCase() || "?";

  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "50%",
        backgroundColor: "#1877f2",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontWeight: "bold",
        fontSize: `${size / 2.5}px`
      }}
    >
      {letter}
    </div>
  );
}

export default Avatar;