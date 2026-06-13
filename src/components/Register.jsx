import { Link } from "react-router-dom";

function Register() {
  return (
    <div style={{ padding: "50px" }}>
      <h1>Register</h1>

      <input placeholder="Name" />
      <br /><br />

      <input placeholder="Email" />
      <br /><br />

      <input placeholder="Password" />
      <br /><br />

      <button>Register</button>

      <br /><br />

      <Link to="/">Back To Login</Link>
    </div>
  );
}

export default Register;