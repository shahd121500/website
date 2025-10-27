import { useNavigate } from "react-router-dom";
import { useState } from "react";
import join from "./join.css";
export default function Join() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    if (password.length < 8) {
      setError("Minimum 8 characters required");
      return;
    }

    setError("");

    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    localStorage.setItem("isLoggedIn", "true");

    navigate("/");
  };

  return (
    <div className="join-container">
      <h2>Join Us</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Full Name" required /><br /><br />
        <input type="email" name="email" placeholder="Email Address" required /><br /><br />
        <input type="password" name="password" placeholder="New Password" required /><br /><br />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}
