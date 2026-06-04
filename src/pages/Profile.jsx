import React from "react";

const Profile = () => {
  const username = localStorage.getItem("username");
  return (
    <div className="profile">
      <h2>User Profile</h2>
      <p>Username: {username}</p>
    </div>
  );
};

export default Profile;
