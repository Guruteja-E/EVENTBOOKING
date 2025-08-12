import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

import Login from "./pages/Login/Login";
import Signup from "./pages/signup/Signup";
import Home from './pages/Home/Home.jsx'
import { ToastContainer, toast } from "react-toastify";

function App() {
  return (
    <>
      <ToastContainer />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;