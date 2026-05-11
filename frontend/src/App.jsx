import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "@/components/valar/Navbar";
import Hero from "@/components/valar/Hero";
import ProblemSection from "@/components/valar/ProblemSection";
import HowItWorks from "@/components/valar/HowItWorks";
import ActionSpeaks from "@/components/valar/ActionSpeaks";
import Infrastructure from "@/components/valar/Infrastructure";
import Differentiation from "@/components/valar/Differentiation";
import ForBrands from "@/components/valar/ForBrands";
import FinalCTA from "@/components/valar/FinalCTA";
import Footer from "@/components/valar/Footer";
import TryValarFitModal from "@/components/valar/TryValarFitModal";
import TryDisclaimerModal from "@/components/valar/TryDisclaimerModal";
import EarlyAccess from "@/pages/EarlyAccess";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";

function Landing() {
  const [disclaimerOpen, setDisclaimerOpen] = React.useState(false);
  const [tryOpen, setTryOpen] = React.useState(false);

  const handleTryClick = () => setDisclaimerOpen(true);
  const handleDisclaimerConfirm = () => setTryOpen(true);

  return (
    <div className="relative min-h-screen bg-[#091413] text-white font-body overflow-x-hidden">
      <Navbar />
      <main>
        <Hero onTryClick={handleTryClick} />
        <ProblemSection />
        <HowItWorks />
        <ActionSpeaks />
        <Infrastructure />
        <Differentiation />
        <ForBrands />
        <FinalCTA />
      </main>
      <Footer />

      <TryDisclaimerModal
        open={disclaimerOpen}
        onOpenChange={setDisclaimerOpen}
        onConfirm={handleDisclaimerConfirm}
      />
      <TryValarFitModal open={tryOpen} onOpenChange={setTryOpen} />
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/early-access" element={<EarlyAccess />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
