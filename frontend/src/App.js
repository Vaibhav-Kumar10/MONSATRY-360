import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HeroSection from "./components/HeroSection";
import VirtualTourSection from "./components/VirtualTourSection";
import InteractiveMapSection from "./components/InteractiveMapSection";
import DigitalArchiveSection from "./components/DigitalArchiveSection";
import FooterSection from "./components/FooterSection";

const Home = () => {
  return (
    <div className="min-h-screen bg-black">
      <HeroSection />
      <VirtualTourSection />
      <InteractiveMapSection />
      <DigitalArchiveSection />
      <FooterSection />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;