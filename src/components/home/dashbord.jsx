import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();


  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

 
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, []);


  const user = JSON.parse(localStorage.getItem("user")); 


  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn"); 
    navigate("/login");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Welcome to your Dashboard</h2>

   
      {user && (
        <p>
          Hello, <strong>{user.name}</strong>!
        </p>
      )}

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
