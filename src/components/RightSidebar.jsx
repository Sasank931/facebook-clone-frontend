import OnlineFriend from "./OnlineFriend";

function RightSidebar() {
  return (
    <div
      style={{
        background: "white",
        padding: "15px",
        borderRadius: "12px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
      }}
    >
      <h3
        style={{
          marginBottom: "15px",
          color: "#65676b"
        }}
      >
        Contacts
      </h3>

      <OnlineFriend name="Alex" />
      <OnlineFriend name="John" />
      <OnlineFriend name="Mike" />
      <OnlineFriend name="Sarah" />
      <OnlineFriend name="David" />
      <OnlineFriend name="Emma" />
    </div>
  );
}

export default RightSidebar;