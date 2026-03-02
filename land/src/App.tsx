import React from "react";
import { motion } from "framer-motion";
import {
  MessageSquareMore,
  ShoppingCart,
  Zap,
  BarChart3,
  Users,
  Lock,
} from "lucide-react";

// *** USE EXTENSION-LESS FORMAT ***
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import UseCases from "./components/UseCases";
import About from "./components/About";
import Contact from "./components/Contact"; // NO .tsx
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <UseCases />
        <Features />
        <Testimonials />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;