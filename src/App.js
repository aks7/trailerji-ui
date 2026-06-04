import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import TrailerPlayer from "./pages/TrailerPlayer";
import Favorites from "./pages/Favorites";
import WatchLater from "./pages/WatchLater";
import Header from "./components/Header";
import AppLayout from "./components/AppLayout";

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/category/:category" element={<Home />} />
          <Route path="/trailer/:videoId" element={<TrailerPlayer />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/watch-later" element={<WatchLater />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;
