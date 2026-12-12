import React from "react";
import { Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome/Welcome";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";

import Home from "./pages/Home/Home";
import Feed from "./components/Feed/Feed";
import PlayVideo from "./pages/PlayVideo/PlayVideo";
import Shorts from "./pages/Shorts/Shorts";
import Tweets from "./pages/Tweets/Tweets";
import Notifications from "./pages/Notifications/Notifications";
import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <Routes>
      {/* WITHOUT NAVBAR AND SIDEBAR */}
      <Route path="/" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* WITH NAVBAR AND SIDEBAR */}
      <Route element={<MainLayout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/watch/:id" element={<PlayVideo />} />
        <Route path="/shorts" element={<Shorts/>} />
        <Route path="/upload" element={<div>Upload Video Page</div>} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/tweets" element={<Tweets/>} />
      </Route>
    </Routes>
  );
}

export default App;
