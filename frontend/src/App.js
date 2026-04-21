import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "@/components/valar/Navbar";
import Hero from "@/components/valar/Hero";
import ProblemSection from "@/components/valar/ProblemSection";
import HowItWorks from "@/components/valar/HowItWorks";
import InteractiveDemo from "@/components/valar/InteractiveDemo";
import Differentiation from "@/components/valar/Differentiation";
import ForBrands from "@/components/valar/ForBrands";
import FinalCTA from "@/components/valar/FinalCTA";
import Footer from "@/components/valar/Footer";

function Landing() {
  return (
    <div className="relative min-h-screen bg-[#091413] text-white font-body overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <HowItWorks />
        <InteractiveDemo />
        <Differentiation />
        <ForBrands />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
