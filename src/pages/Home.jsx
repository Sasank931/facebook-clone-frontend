import Navbar from "../components/Navbar";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";
import LeftSidebar from "../components/LeftSidebar";
import RightSidebar from "../components/RightSidebar";
import Stories from "../components/Stories";

function Home() {
  return (
    <>
      <Navbar />

      <div
        style={{
          display: "flex",
          background: "#f0f2f5",
          minHeight: "100vh",
          padding: "20px"
        }}
      >
        <div style={{ width: "20%" }}>
          <LeftSidebar />
        </div>

        <div
          style={{
            flex: 1,
            maxWidth: "700px",
            margin: "0 auto",
            padding: "0 20px"
          }}
        >
          <Stories />
          <CreatePost />

          <PostCard />
          <PostCard />
          <PostCard />
        </div>

        <div style={{ width: "20%" }}>
          <RightSidebar />
        </div>
      </div>
    </>
  );
}

export default Home;