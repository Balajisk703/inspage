import React, { useState } from "react";
import { motion, AnimatePresence, useTransform, useMotionTemplate } from "framer-motion";
import {
  MessageSquareMore,
  ShoppingCart,
  MessageCircle,
  Users,
  ArrowRight,
  X,
  Zap,
  Repeat
} from "lucide-react";
import { scrollToSection } from "../utils/navigation";
import ChatDemo from "./ChatDemo";
import { useMouseParallax } from "../hooks/useMouseParallax";

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
  stats: string;
  color: string;
  promoContent: string;
}

const features: Feature[] = [
  {
    icon: MessageSquareMore,
    title: "Smart Auto Replies",
    description: "Respond instantly with AI that keeps conversations natural.",
    stats: "45 percent faster responses",
    color: "from-orange-400 to-orange-600",
    promoContent: "Instaxbot's Smart Auto Replies detect user intent from incoming messages and respond in real-time with relevant, personalized replies. Powered by keyword triggers, AI understanding, and smart logic, this feature helps you simulate natural conversations—boosting engagement while saving time."
  },
  {
    icon: Users,
    title: "Human Agents",
    description: "Switch to a real person anytime for personalized support.",
    stats: "92 percent order accuracy",
    color: "from-red-500 to-orange-600",
    promoContent: "Instaxbot's Human Agent feature, real people can step in to handle conversations that require personal attention. Whether it's a complex query, sensitive issue, or a high-value lead, you can take over the chat instantly—ensuring a smooth, human touch whenever it's needed."
  },
  {
    icon: ShoppingCart,
    title: "Product Catalogue",
    description: "Showcase products in chat and serve more customers effortlessly.",
    stats: "Handle three times more customers",
    color: "from-amber-400 to-orange-500",
    promoContent: "Instaxbot lets you display your product catalog in an interactive carousel format, allowing users to swipe through multiple items with images, names, and prices directly in the chat. This visually engaging experience makes it easier for customers to browse, select, and even buy—without ever leaving the conversation."
  },
  {
    icon: MessageCircle,
    title: "Comment Automation",
    description: "Turn comments into leads automatically.",
    stats: "Save up to 20 hours each week",
    color: "from-orange-500 to-red-600",
    promoContent: "Instaxbot's Comment Automation instantly replies to comments on your Instagram posts or reels via Direct Message. Whether it's a thank you note, a product link, a template message, or a follow-up question, you can set custom responses that boost engagement, drive traffic, and convert commenters into loyal customers."
  },
  {
    icon: Repeat,
    title: "Story Replies Automation",
    description: "Engage followers instantly and stay top of mind.",
    stats: "Boost engagement by 60 percent",
    color: "from-rose-500 to-orange-400",
    promoContent: "Turn your Instagram Stories into an engagement powerhouse. With Story Replies Automation, Instaxbot instantly responds to your followers' replies, making them feel heard and valued. This is perfect for running polls, Q&As, or simply acknowledging every interaction, building a stronger community around your brand."
  },
  {
    icon: Zap,
    title: "Chat to Checkout",
    description: "Let customers complete purchases right in chat.",
    stats: "25 percent higher conversions",
    color: "from-red-600 to-orange-500",
    promoContent: "Transform conversations into conversions with our Chat to Checkout feature. Customers can browse products, ask questions, and make a purchase all within the Instagram DM. By simplifying the buying process, you reduce friction and cart abandonment, leading to a significant boost in sales and customer satisfaction."
  }
];

const Features = () => {
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);
  const { mouseX, mouseY, handleMouseMove, handleMouseLeave } = useMouseParallax();

  const openFeaturePopup = (feature: Feature) => setSelectedFeature(feature);
  const closeFeaturePopup = () => setSelectedFeature(null);

  return (
    <section
      id="features"
      className="py-24 bg-gradient-to-b from-orange-50/30 to-white relative overflow-hidden px-4 sm:px-6 lg:px-8"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative text-gray-900">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.div className="inline-block p-2 bg-white rounded-2xl shadow-xl mb-6 border border-orange-100">
            <span className="bg-gradient-to-r from-orange-500 to-red-600 px-4 py-2 rounded-xl text-white font-semibold">
              Features and Benefits
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-5xl font-black leading-tight">
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Everything you need to grow your Instagram business
            </span>
          </h2>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              index={index}
              mouseX={mouseX}
              mouseY={mouseY}
              onClick={() => openFeaturePopup(feature)}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={() => scrollToSection("pricing")}
            className="px-10 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-extrabold rounded-2xl shadow-lg shadow-orange-200 hover:scale-105 transition-transform"
          >
            View Pricing
          </button>
        </div>

        <div className="mt-24 flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full max-w-[420px] mx-auto lg:mx-0 bg-white p-4 rounded-[2.5rem] shadow-2xl border border-orange-50 order-1 lg:order-none"
          >
            <ChatDemo />
          </motion.div>

          <div className="space-y-6 lg:space-y-8 order-2 lg:order-none text-center lg:text-left">
            <h4 className="text-3xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent leading-tight px-4 lg:px-0">
              Transform Your Instagram Business
            </h4>
            <div className="space-y-4 lg:space-y-6 px-4 lg:px-0">
              {[
                { icon: MessageSquareMore, title: "Natural Conversations", text: "AI responses that sound like you" },
                { icon: ShoppingCart, title: "Order Processing", text: "Handle sales on autopilot" },
                { icon: Users, title: "24/7 Support", text: "Never miss a DM again" }
              ].map((item) => (
                <div key={item.title} className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left space-y-2 sm:space-y-0 sm:space-x-4">
                  <div className="flex-shrink-0 p-3 bg-orange-100 rounded-xl">
                    <item.icon className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">{item.title}</h5>
                    <p className="text-sm text-gray-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center lg:justify-start pt-4">
              <button
                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold rounded-xl flex items-center space-x-2 shadow-lg shadow-orange-100"
                onClick={() => scrollToSection("pricing")}
              >
                <span>Get Started Today</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedFeature && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-xl flex items-center justify-center z-50 p-4"
            onClick={closeFeaturePopup}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="bg-white rounded-[2.5rem] p-8 sm:p-12 max-w-2xl w-full shadow-2xl relative overflow-hidden border border-white"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeFeaturePopup}
                className="absolute right-8 top-8 p-3 bg-gray-50 hover:bg-orange-100 rounded-full transition-colors z-20 group"
              >
                <X className="w-6 h-6 text-gray-400 group-hover:text-orange-600 transition-colors" />
              </button>

              <div className="relative z-10">
                <div className="flex items-center space-x-6 mb-8">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${selectedFeature.color} shadow-lg flex items-center justify-center`}>
                    <selectedFeature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 tracking-tight">{selectedFeature.title}</h3>
                </div>

                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  {selectedFeature.promoContent}
                </p>

                <div className="bg-orange-50/50 p-6 rounded-3xl border border-orange-100 mb-8">
                  <p className="text-orange-800 font-extrabold flex items-center text-lg">
                    <Zap className="w-6 h-6 mr-3 fill-orange-500 text-orange-500 animate-pulse" />
                    IMPACT: {selectedFeature.stats}
                  </p>
                </div>

                <div className="flex justify-center sm:justify-start">
                  <button
                    onClick={() => { closeFeaturePopup(); scrollToSection("pricing"); }}
                    className="px-10 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-black rounded-2xl shadow-xl shadow-orange-200 hover:scale-105 active:scale-95 transition-transform"
                  >
                    GET STARTED NOW
                  </button>
                </div>
              </div>

              {/* Decorative Subtle Background Icon */}
              <div className="absolute top-0 right-0 p-12 opacity-[0.03] z-0 pointer-events-none text-gray-900">
                <selectedFeature.icon className="w-80 h-80" strokeWidth={1} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const FeatureCard = ({ feature, index, mouseX, mouseY, onClick }: any) => {
  // 3D Tilt Transforms
  const rotateX = useTransform(mouseY, [0, 1], [10, -10]);
  const rotateY = useTransform(mouseX, [0, 1], [-10, 10]);

  // Dynamic Reflection Gloss
  const reflection = useMotionTemplate`radial-gradient(
    600px circle at ${useTransform(mouseX, [0, 1], [0, 100])}% ${useTransform(mouseY, [0, 1], [0, 100])}%, 
    rgba(255, 255, 255, 0.3), 
    transparent 80%
  )`;

  return (
    <div style={{ perspective: "1200px" }} className="h-full">
      <motion.div
        style={{ rotateX, rotateY }}
        whileHover={{ scale: 1.02 }}
        onClick={onClick}
        className="group relative bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-gray-100 transition-all duration-300 flex flex-col h-full hover:shadow-2xl cursor-pointer overflow-hidden transform-gpu"
      >
        {/* Dynamic Reflection Overlay */}
        <motion.div
          className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: reflection }}
        />

        {/* Subtle Background Watermark Icon */}
        <div className="absolute -top-6 -right-6 text-gray-900 opacity-[0.03] transition-transform duration-700 ease-in-out transform group-hover:scale-110 group-hover:-rotate-12 z-0">
          <feature.icon className="w-48 h-48" strokeWidth={1} />
        </div>

        <div className="relative z-10 flex flex-col h-full">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} p-3 shadow-lg flex items-center justify-center mb-8`}>
            <feature.icon className="w-8 h-8 text-white" />
          </div>

          <div className="flex-grow space-y-4">
            <h3 className="text-2xl font-black text-gray-900 leading-tight">
              {feature.title}
            </h3>
            <p className="text-gray-600 leading-relaxed text-base">
              {feature.description}
            </p>
          </div>

          <div
            className="flex items-center text-orange-600 font-black group/link pt-8 mt-6 border-t border-gray-50 uppercase text-xs tracking-widest"
          >
            <span className="relative">
              LEARN MORE
              <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-orange-500 group-hover/link:w-full transition-all duration-300" />
            </span>
            <ArrowRight className="w-4 h-4 ml-2 transform group-hover/link:translate-x-1 transition-transform" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Features;