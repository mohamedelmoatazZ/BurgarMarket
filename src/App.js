import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HashRouter as Router, Route, Routes } from "react-router-dom";

import "./index.css";
import Home from "./pages/Home/Home";
import Section7 from "./pages/Home/Section7";
import Section2 from "./pages/Home/Section2";
import Section3 from "./pages/Home/Section3";
import Section6 from "./pages/Home/Section6";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Section2 />} />
        <Route path="/menu" element={<Section2 />} />
        <Route path="/shop" element={<Section3 />} />
        <Route path="/blog" element={<Section6 />} />
        <Route path="/contact" element={<Section7 />} />
      </Routes>
    </Router>
  );
}
