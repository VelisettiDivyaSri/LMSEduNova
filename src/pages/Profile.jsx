import { useEffect, useState } from "react";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    setUser(loggedUser);
  }, []);

  if (!user) {
    return <h2 style={{ textAlign: "center" }}>Please Login</h2>;
  }

  return (
    <div className="profile-page">
      <div className="profile-card">

        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="Profile"
          className="profile-image"
        />

        <h2>{user.name}</h2>

        <p><strong>Email:</strong> {user.email}</p>

        <p><strong>Role:</strong> {user.role}</p>

        <p><strong>Status:</strong> Active Student</p>

      </div>
    </div>
  );
}

export default Profile;