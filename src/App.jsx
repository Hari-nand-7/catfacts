import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Contact from "./pages/Contact";
import Home from "./pages/Home";

function App() {
  return (
    <div className="container mt-4">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark rounded">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Cat Facts </Link>
          <div>
            <Link className="btn btn-outline-light mx-1" to="/">Home</Link>
            <Link className="btn btn-outline-light mx-1" to="/landingpage">About</Link>
            
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/landingpage" element={<LandingPage />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;
