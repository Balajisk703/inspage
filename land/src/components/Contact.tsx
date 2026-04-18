import React from "react";
import { motion, useTransform } from "framer-motion";
import { Mail, MessageCircle, Send, Instagram } from "lucide-react";
import { useMouseParallax } from "../hooks/useMouseParallax";

const Contact = () => {
    const { mouseX, mouseY, handleMouseMove, handleMouseLeave } = useMouseParallax();

    const textX = useTransform(mouseX, [0, 1], [-15, 15]);
    const textY = useTransform(mouseY, [0, 1], [-10, 10]);

    const formX = useTransform(mouseX, [0, 1], [15, -15]);
    const formY = useTransform(mouseY, [0, 1], [10, -10]);

    return (
        <section
            id="contact"
            className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden text-gray-900"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-1.5 bg-orange-50 border border-orange-100 rounded-full text-orange-600 font-bold text-sm tracking-wider mb-4">
                        CONTACT US
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-black text-gray-900 leading-tight mb-4">
                        Ready to <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">Automate?</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Get in touch with us to learn how Instaxbot can transform your Instagram presence.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    {/* Contact Info */}
                    <motion.div
                        style={{ x: textX, y: textY }}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        {[
                            { icon: Mail, title: "Email Us", text: "techvaseegrah@gmail.com" },
                            { icon: MessageCircle, title: "Live Chat", text: "Available 24/7 on our dashboard" },
                            { icon: Instagram, title: "Instagram DM", text: "app.instaxbot.com", link: "https://app.instaxbot.com/login" },
                            { icon: Send, title: "WhatsApp", text: "+91 90474 84484" }
                        ].map((item, idx) => {
                            const Content = (
                                <>
                                    <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                        <item.icon className="w-6 h-6 text-orange-600" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">{item.title}</h4>
                                        <p className="text-gray-600">{item.text}</p>
                                    </div>
                                </>
                            );

                            return item.link ? (
                                <a
                                    key={idx}
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-start space-x-4 group cursor-pointer"
                                >
                                    {Content}
                                </a>
                            ) : (
                                <div key={idx} className="flex items-start space-x-4">
                                    {Content}
                                </div>
                            );
                        })}

                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        style={{ x: formX, y: formY }}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white p-8 rounded-3xl border border-orange-100 shadow-xl"
                    >
                        <form className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                                    placeholder="Your Name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                                    placeholder="techvaseegrah@gmail.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                                <textarea
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all h-32"
                                    placeholder="How can we help?"
                                ></textarea>
                            </div>
                            <button className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold rounded-xl shadow-lg shadow-orange-200 hover:scale-[1.02] transition-transform flex items-center justify-center space-x-2">
                                <span>Send Message</span>
                                <Send className="w-5 h-5" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
