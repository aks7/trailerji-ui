import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import TrailerPlayer from "./pages/TrailerPlayer";
import Header from "./components/Header";

function App() {
  return (
      <div>
        <Header />
        <main style={{ marginTop: "70px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/trailer/:videoId" element={<TrailerPlayer />} />
          </Routes>
        </main>
      </div>
  );
}

export default App;
