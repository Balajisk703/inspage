import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Instagram, Star } from "lucide-react";
import useResponsiveVideo from "../hooks/useResponsiveVideo";

const Hero = () => {
  const { videoSrc } = useResponsiveVideo();

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full flex items-end lg:items-center justify-center overflow-hidden bg-black text-white"
    >
      {/* BACKGROUND VIDEO */}
      <div className="absolute inset-0 z-0">
        <video
          key={videoSrc}
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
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
            AI-Powered Instagram Growth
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
                AI-Powered Instagram Growth
              </span>
            </div>

            {/* Master Headline */}
            <h1 className="text-3xl md:text-5xl lg:text-7xl font-black tracking-tight text-gray-900 leading-[1.1] md:leading-[1.1]">
              <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                Boost Your <br />
              </span>
              <span className="inline-flex items-center">
                <Instagram className="w-8 h-8 md:w-14 md:h-14 text-orange-600 mr-2" />
                <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                  Sales
                </span>
              </span> <br />
              <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                Smart Automation
              </span>
            </h1>

            {/* Compact Description */}
            <p className="mt-6 text-sm lg:text-lg text-black max-w-md leading-relaxed font-semibold px-4 lg:px-0">
              Intelligent automation for smoother Instagram operations and faster growth.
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
        </div>
      </div>
    </section>
  );
};

export default Hero;
