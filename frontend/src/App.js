import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import TextbooksPage from "./pages/TextbooksPage";
import TranslatorPage from "./pages/TranslatorPage";
import ContentIdeaGenerator from "./pages/ContentIdeaGenerator";
import ChatbotPage from "./pages/ChatbotPage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* ✅ Navbar stays on top */}
        <Navbar />

        {/* ✅ Page content */}
        <main className="flex-grow bg-gray-50">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/textbooks" element={<TextbooksPage />} />
            <Route path="/translator" element={<TranslatorPage />} />
            <Route path="/idea-generator" element={<ContentIdeaGenerator />} />
            <Route path="/chatbot" element={<ChatbotPage />} />
          </Routes>
        </main>

        {/* ✅ Footer stays at bottom */}
        <Footer />
      </div>
    </Router>
  );
}
