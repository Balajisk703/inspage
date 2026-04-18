import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Instagram, Star } from "lucide-react";
import useResponsiveVideo from "../hooks/useResponsiveVideo";
import AIChatBox from "./AIChatBox";

const Hero = () => {
  const { videoSrc } = useResponsiveVideo();
  const heroFallbackImage = "/image 68.png";

  const [isMobile, setIsMobile] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    setIsVideoLoaded(false);
  }, [videoSrc]);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full flex items-end lg:items-center justify-center overflow-hidden bg-[#f7f1ea] text-white"
    >
      {/* BACKGROUND VIDEO */}
      <div className="absolute inset-0 z-0">
        <div
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-500 ${isVideoLoaded ? "opacity-0" : "opacity-100"
            }`}
          style={{ backgroundImage: `url("${heroFallbackImage}")` }}
        />
        <video
          key={videoSrc}
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={heroFallbackImage}
          onLoadedData={() => setIsVideoLoaded(true)}
          className={`w-full h-full object-cover transition-opacity duration-500 ${isVideoLoaded ? "opacity-100" : "opacity-0"
            }`}
        />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />
      </div>

      {/* Mobile-only Top Badge */}
      <div className="lg:hidden absolute top-28 left-0 right-0 flex justify-center z-20 px-6">
        <div className="inline-flex items-center space-x-2 bg-white border border-orange-100 rounded-full px-4 py-1.5 shadow-md">
          <div className="bg-orange-500 rounded-full p-0.5">
            <Star className="w-2.5 h-2.5 text-white fill-current" />
          </div>
          <span className="text-[11px] font-bold text-orange-600 uppercase tracking-wider whitespace-nowrap">
            AI-Powered Instagram Growth & Automation
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full pb-6 lg:pb-0 pt-12 lg:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* LEFT SIDE: TEXT & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Small Professional Badge - Desktop Only */}
            <div className="hidden lg:inline-flex items-center space-x-2 bg-white border border-orange-100 rounded-full px-3 py-1 mb-6 shadow-sm">
              <div className="bg-orange-500 rounded-full p-0.5">
                <Star className="w-2.5 h-2.5 text-white fill-current" />
              </div>
              <span className="text-[11px] font-bold text-orange-600 uppercase tracking-wider">
                AI-Powered Instagram Growth & Automation
              </span>
            </div>

            {/* Master Headline */}
            <h1 className="text-3xl md:text-5xl lg:text-7xl font-black tracking-tight text-gray-900 leading-[1.1] md:leading-[1.1]">
              <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                Automate Your <br />
              </span>
              <span className="inline-flex items-center">
                <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                  Instagram
                </span>
              </span> <br />
              <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                With Instaxbot
              </span>
            </h1>

            {/* Compact Description */}
            <p className="mt-6 text-sm lg:text-lg text-black max-w-md leading-relaxed font-semibold px-4 lg:px-0">
              AI-powered growth and automated customer engagement that boosts sales and saves hours every day.
            </p>

            {/* Button Group */}
            <div className="mt-8 flex flex-row items-center justify-center lg:justify-start gap-3 w-full sm:w-auto px-2 lg:px-0">
              <motion.button
                onClick={() => window.location.href = "https://app.instaxbot.com/login"}
                whileHover={{ scale: 1.03 }}
                className="flex-1 sm:flex-none px-4 sm:px-8 py-3.5 bg-gradient-to-r from-orange-500 to-red-600 text-white text-[13px] sm:text-base font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-orange-200 whitespace-nowrap"
              >
                <span>Start Free</span>
                <ArrowRight className="w-4 h-4 flex-shrink-0" />
              </motion.button>

              <button className="flex-1 sm:flex-none px-4 sm:px-8 py-3.5 bg-white border border-gray-200 rounded-xl text-[13px] sm:text-base font-bold text-gray-700 hover:border-orange-200 transition-all shadow-sm whitespace-nowrap">
                View Demo
              </button>
            </div>

            {/* Details: Stats */}
            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 sm:gap-16 lg:gap-10 pt-8 border-t border-orange-100 w-full max-w-xl mx-auto lg:mx-0">
              <div className="text-left">
                <div className="text-xl lg:text-2xl font-black text-orange-600">2M+</div>
                <div className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">Messages</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-xl lg:text-2xl font-black text-orange-600">10K+</div>
                <div className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">Businesses</div>
              </div>
              <div className="text-right lg:text-left">
                <div className="text-xl lg:text-2xl font-black text-orange-600">98%</div>
                <div className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">Success</div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: AI CHAT BOX */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-[420px] mx-auto lg:mx-0 mt-8 lg:mt-0"
          >
            <AIChatBox />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
