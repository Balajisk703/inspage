import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share, Download, X, Smartphone, CheckCircle2 } from "lucide-react";
import { usePWA } from "../hooks/usePWA";

const AppAccess = () => {
  const { isInstallable, install } = usePWA();
  const [isVisible, setIsVisible] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [step, setStep] = useState<"initial" | "installing" | "success">("initial");

  useEffect(() => {
    // Check if it's iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIOS(isIOSDevice);

    // Show after a short delay on mobile
    const timer = setTimeout(() => {
      if (isInstallable || isIOSDevice) {
        setIsVisible(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [isInstallable]);

  const handleInstall = async () => {
    setStep("installing");
    if (isInstallable) {
      const outcome = await install();
      if (outcome === "accepted") {
        setStep("success");
        setTimeout(() => setIsVisible(false), 3000);
      } else {
        setStep("initial");
      }
    }
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-6 left-4 right-4 z-[100] md:left-auto md:right-8 md:w-96"
      >
        <div className="relative overflow-hidden bg-white/80 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] p-5">
          {/* Background Gradient Orbs */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-red-500/10 rounded-full blur-3xl" />

          {/* Close Button */}
          <button
            onClick={() => setIsVisible(false)}
            className="absolute top-4 right-4 p-1 rounded-full hover:bg-black/5 transition-colors"
          >
            <X size={18} className="text-gray-400" />
          </button>

          <div className="flex items-start space-x-4">
            {/* App Icon Mockup */}
            <div className="relative flex-shrink-0">
              <div className="absolute -inset-1 bg-gradient-to-tr from-orange-500 to-red-600 rounded-2xl blur-sm opacity-50" />
              <div className="relative w-14 h-14 bg-white rounded-2xl p-2.5 shadow-sm border border-gray-100 flex items-center justify-center">
                <img src="/icons/logo.png" alt="InstaXbot" className="w-full h-full object-contain" />
              </div>
            </div>

            <div className="flex-1 pt-1">
              <h3 className="text-lg font-bold text-gray-900 leading-tight">
                InstaXbot App
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Install for a better experience and real-time updates.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {isIOS ? (
              <div className="bg-orange-50/50 rounded-2xl p-4 border border-orange-100">
                <p className="text-xs font-semibold text-orange-800 uppercase tracking-wider mb-3">
                  How to Install on iOS
                </p>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-700">
                    <div className="w-6 h-6 rounded-full bg-white border border-orange-200 flex items-center justify-center mr-3 shadow-sm">
                      <Share size={12} className="text-orange-600" />
                    </div>
                    <span>Tap the <span className="font-bold">Share</span> button</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <div className="w-6 h-6 rounded-full bg-white border border-orange-200 flex items-center justify-center mr-3 shadow-sm">
                      <Download size={12} className="text-orange-600" />
                    </div>
                    <span>Select <span className="font-bold">Add to Home Screen</span></span>
                  </div>
                </div>
              </div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleInstall}
                disabled={step !== "initial"}
                className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center transition-all duration-300 shadow-lg shadow-orange-500/20
                  ${step === "success"
                    ? "bg-green-500 text-white shadow-green-500/20"
                    : "bg-gradient-to-r from-orange-500 to-red-600 text-white hover:shadow-orange-500/40"
                  }`}
              >
                {step === "initial" && (
                  <>
                    <Smartphone size={18} className="mr-2" />
                    Install Web App
                  </>
                )}
                {step === "installing" && (
                  <div className="flex items-center">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                    Connecting...
                  </div>
                )}
                {step === "success" && (
                  <>
                    <CheckCircle2 size={18} className="mr-2" />
                    Added Successfully!
                  </>
                )}
              </motion.button>
            )}

            <button
              onClick={() => setIsVisible(false)}
              className="w-full py-2.5 rounded-2xl font-medium text-sm text-gray-500 hover:text-gray-800 hover:bg-gray-50 transition-all"
            >
              Not now, thanks
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AppAccess;
