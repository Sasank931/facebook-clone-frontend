return (
  <div
    style={{
      background: "#f0f2f5",
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "100px"
    }}
  >
    {/* Left Side */}

    <div style={{ width: "500px" }}>
      <h1
        style={{
          color: "#1877f2",
          fontSize: "60px",
          fontWeight: "bold"
        }}
      >
        facebook
      </h1>

      <h2
        style={{
          fontWeight: "normal"
        }}
      >
        Connect with friends and the world
        around you on Facebook.
      </h2>
    </div>

    {/* Right Side */}

    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "10px",
        width: "380px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.15)"
      }}
    >
      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      <input
        type="email"
        placeholder="Email address"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
        style={{
          width: "100%",
          padding: "14px",
          marginBottom: "12px",
          borderRadius: "6px",
          border: "1px solid #ddd"
        }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
        style={{
          width: "100%",
          padding: "14px",
          marginBottom: "12px",
          borderRadius: "6px",
          border: "1px solid #ddd"
        }}
      />

      <button
        onClick={handleLogin}
        style={{
          width: "100%",
          padding: "14px",
          background: "#1877f2",
          color: "white",
          border: "none",
          borderRadius: "6px",
          fontWeight: "bold",
          fontSize: "16px"
        }}
      >
        Log In
      </button>

      <hr
        style={{
          margin: "20px 0"
        }}
      />

      <Link to="/register">
        <button
          style={{
            width: "100%",
            padding: "14px",
            background: "#42b72a",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold"
          }}
        >
          Create New Account
        </button>
      </Link>
    </div>
  </div>
);