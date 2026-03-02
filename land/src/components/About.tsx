import { motion, useTransform } from "framer-motion";
import { Bot, ShoppingBag, MessageCircle, Clock } from "lucide-react";
import { useMouseParallax } from "../hooks/useMouseParallax";

const highlights = [
  {
    icon: MessageCircle,
    label: "Instant Responses",
    text: "Replies to messages, comments & story interactions automatically",
  },
  {
    icon: ShoppingBag,
    label: "Order Management",
    text: "Showcases products and guides customers through the buying journey",
  },
  {
    icon: Bot,
    label: "Natural Conversations",
    text: "Every interaction feels natural while helping your brand scale efficiently",
  },
  {
    icon: Clock,
    label: "24 / 7 Always On",
    text: "Stays connected with your audience around the clock, non-stop",
  },
];

const About = () => {
  const { mouseX, mouseY, handleMouseMove, handleMouseLeave } = useMouseParallax();

  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-orange-50/40 to-white overflow-hidden text-gray-900"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-orange-50 border border-orange-100 rounded-full text-orange-600 font-bold text-sm tracking-wider mb-4">
            ABOUT INSTAXBOT
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-gray-900 leading-tight">
            Built to{" "}
            <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
              Grow Your Business
            </span>{" "}
            on Instagram
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <AboutCard
              key={item.label}
              item={item}
              index={index}
              mouseX={mouseX}
              mouseY={mouseY}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutCard = ({ item, index, mouseX, mouseY }: any) => {
  const x = useTransform(mouseX, [0, 1], [index % 2 === 0 ? -10 : 10, index % 2 === 0 ? 10 : -10]);
  const y = useTransform(mouseY, [0, 1], [index < 2 ? -10 : 10, index < 2 ? 10 : -10]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white p-6 rounded-3xl border border-orange-50 shadow-lg shadow-orange-900/5 hover:border-orange-200 hover:shadow-orange-900/10 transition-all duration-300"
      style={{ x, y }}
    >
      <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-orange-200 group-hover:scale-110 transition-transform">
        <item.icon className="w-6 h-6 text-white" />
      </div>
      <h4 className="font-bold text-gray-900 text-base mb-1">
        {item.label}
      </h4>
      <p className="text-sm text-gray-500 leading-relaxed">
        {item.text}
      </p>
    </motion.div>
  );
};

export default About;