import { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const { logout } = useContext(AuthContext);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await API.get("/auth/profile");
        setUser(data);
      } catch {
        alert("Unauthorized");
      }
    };

    fetchProfile();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      {user && (
        <>
          <p>Welcome {user.name}</p>
          <p>Email: {user.email}</p>
        </>
      )}
      <button onClick={logout}>Logout</button>
    </div>
  );
}