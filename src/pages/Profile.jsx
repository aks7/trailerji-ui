import React from "react";

const username = localStorage.getItem("username");
const Profile = () => (
    <div className="profile">
        <h2>User Profile</h2>
        <p>Username: {username}</p>
        {/* Add more user details/favorites here */}
    </div>
);

export default Profile;
