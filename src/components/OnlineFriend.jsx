import Avatar from "./Avatar";

function OnlineFriend({ name }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "10px"
      }}
    >
      <Avatar name={name} />

      <span>{name}</span>
    </div>
  );
}

export default OnlineFriend;