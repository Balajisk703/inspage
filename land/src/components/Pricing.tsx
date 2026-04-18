import React from "react";
import { motion, useTransform } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { useMouseParallax } from "../hooks/useMouseParallax";

const plans = {
    monthly: {
        basic: "Free Trial",
        professional: 999,
    },
};

const features = {
    basic: [
        { name: "Comments Automation", description: "Auto-reply to post comments" },
        { name: "Story Comments Automation", description: "Auto-reply to story comments" },
        { name: "24/7 Support", description: "Get help when you need it" },
    ],
    professional: [
        { name: "Advanced Auto-Replies to DM", description: "AI-powered responses" },
        { name: "Comment Automation", description: "Auto-reply to comments" },
        { name: "Story Automation", description: "Auto-reply to story comments" },
        { name: "Product Catalogue", description: "Swipeable product carousels" },
        { name: "Unlimited Contacts & DM", description: "No cap on contacts or replies" },
        { name: "Chat to Checkout", description: "Complete purchases in Instagram chat" },
        { name: "Order to Delivery", description: "Manage orders through delivery" },
    ],
};

const Pricing = () => {
    const { mouseX, mouseY, handleMouseMove, handleMouseLeave } = useMouseParallax();

    return (
        <section
            id="pricing"
            className="py-24 bg-gradient-to-b from-orange-50/30 to-white px-4 sm:px-6 lg:px-8 text-gray-900"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <span className="px-4 py-1 rounded-full bg-orange-100 text-orange-600 text-sm font-semibold">
                        Simple Pricing
                    </span>
                    <h2 className="mt-4 text-3xl sm:text-5xl font-black leading-tight">
                        Choose Your <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">Growth Plan</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        No hidden fees. Cancel anytime.
                    </p>
                </motion.div>

                {/* Pricing Cards */}
                <div className="flex justify-center items-stretch gap-8 flex-wrap">
                    <PricingCard
                        title="Basic"
                        price={plans.monthly.basic}
                        description="Perfect for getting started"
                        features={features.basic}
                        mouseX={mouseX}
                        mouseY={mouseY}
                        index={0}
                    />
                    <PricingCard
                        title="Professional"
                        price={plans.monthly.professional}
                        description="Perfect for growing businesses"
                        features={features.professional}
                        mouseX={mouseX}
                        mouseY={mouseY}
                        index={1}
                        featured
                    />
                </div>
            </div>
        </section>
    );
};

const PricingCard = ({ title, price, description, features, mouseX, mouseY, index, featured }: any) => {
    const x = useTransform(mouseX, [0, 1], [index === 0 ? -15 : 15, index === 0 ? 15 : -15]);
    const y = useTransform(mouseY, [0, 1], [-10, 10]);

    return (
        <motion.div
            style={{ x, y }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className={`relative p-1 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl w-full max-w-md flex self-stretch ${featured ? 'shadow-2xl shadow-orange-500/20' : ''}`}
        >
            <div className="bg-white rounded-xl p-6 relative flex flex-col w-full h-full">
                <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2">
                    <motion.div
                        initial={{ rotate: 0 }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                        <Sparkles className="w-6 h-6 text-orange-500" />
                    </motion.div>
                </div>

                <h3 className="text-base font-semibold text-gray-900">{title}</h3>
                <p className="mt-2 text-sm text-gray-500">{description}</p>

                <div className="mt-6">
                    <div className="flex items-baseline">
                        {typeof price === "number" ? (
                            <>
                                <span className="text-3xl font-bold">&#8377;{price}</span>
                                <span className="ml-2 text-sm text-gray-500">/month</span>
                            </>
                        ) : (
                            <span className="text-3xl font-bold">{price}</span>
                        )}
                    </div>
                </div>

                <div className="mt-8 flex-grow">
                    <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4 h-full">
                        <h4 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">INCLUDED FEATURES</h4>
                        <ul className="space-y-4">
                            {features.map((feature: any, idx: number) => (
                                <motion.li
                                    key={feature.name}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-start space-x-3 group"
                                >
                                    <div className="bg-white rounded-full p-1 shadow-sm mt-1 group-hover:bg-orange-100 transition-colors duration-200">
                                        <Check className="w-4 h-4 text-orange-500 shrink-0" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 line-height-tight">{feature.name}</p>
                                        <p className="text-xs text-gray-500">{feature.description}</p>
                                    </div>
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </div>

                <a
                    href="https://app.instaxbot.com/login"
                    className="mt-8 w-full block text-center bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all group relative overflow-hidden"
                >
                    <span className="relative z-10">Get Started</span>
                </a>
            </div>
        </motion.div>
    );
};

export default Pricing;
