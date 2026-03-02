import React from "react";
import { motion } from "framer-motion";
import { Instagram, Twitter, Facebook, Linkedin, Send, MessageSquareMore } from "lucide-react";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        Product: ["Features", "Pricing", "Case Studies", "Reviews", "Updates"],
        Company: ["About", "Careers", "Press", "News", "Contact"],
        Resources: ["Blog", "Newsletter", "Help Center", "Tutorials", "API"],
    };

    const socialLinks = [
        { icon: Instagram, href: "#", label: "Instagram" },
        { icon: Twitter, href: "#", label: "Twitter" },
        { icon: Facebook, href: "#", label: "Facebook" },
        { icon: Linkedin, href: "#", label: "LinkedIn" },
    ];

    return (
        <footer className="bg-[#FF5722] text-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 py-10 md:py-16 relative">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-x-8 gap-y-8 md:gap-y-12">
                    {/* Brand Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        <motion.a
                            href="/"
                            className="flex items-center space-x-2"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <img src="./footeri.png" alt="InstaXbot Logo" className="w-8 h-8 relative object-contain" />
                            <div className="flex items-center">
                                <span className="text-xl font-black text-white tracking-tight">InstaX</span>
                                <span className="text-xl font-bold text-white/90 tracking-tight">bot</span>
                            </div>
                        </motion.a>
                        <p className="text-white/80 max-w-sm leading-relaxed text-sm">
                            Transform your Instagram business with automated messaging and
                            intelligent customer engagement tools powered by cutting-edge AI technology.
                        </p>
                        <div className="flex space-x-4">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all"
                                    aria-label={social.label}
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <social.icon className="h-5 w-5" />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Links Sections */}
                    {Object.entries(footerLinks).map(([category, links], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="lg:col-span-1"
                        >
                            <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4 md:mb-6">
                                {category}
                            </h3>
                            <ul className="space-y-2 md:space-y-4">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-sm text-white/70 hover:text-white transition-colors relative group"
                                        >
                                            {link}
                                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}

                    {/* Newsletter Section - Now part of the main grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="lg:col-span-1"
                    >
                        <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4 md:mb-6">
                            Newsletter
                        </h3>
                        <p className="text-[11px] text-white/80 mb-4 md:mb-6 leading-relaxed">
                            Subscribe for latest updates.
                        </p>
                        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full px-4 py-2.5 border border-white/20 rounded-xl focus:ring-2 focus:ring-white/50 focus:border-transparent bg-white/5 backdrop-blur-sm transition-all duration-300 placeholder:text-white/40 text-sm outline-none"
                            />
                            <motion.button
                                type="submit"
                                className="w-full bg-white text-[#FF5722] px-4 py-2.5 rounded-xl font-black text-sm flex items-center justify-center space-x-2 group"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span>Join</span>
                                <Send className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                        </form>
                    </motion.div>
                </div>

                {/* Bottom Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mt-10 md:mt-16 border-t border-white/20 pt-6 md:pt-8"
                >
                    <div className="flex flex-col sm:flex-row justify-between items-center">
                        <p className="text-white/60 text-sm">
                            © {currentYear} InstaBot. All rights reserved.
                        </p>
                        <div className="mt-4 sm:mt-0">
                            <ul className="flex space-x-8">
                                {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
                                    <motion.li
                                        key={item}
                                        whileHover={{ y: -2 }}
                                    >
                                        <a
                                            href="#"
                                            className="text-sm text-white/60 hover:text-white transition-colors"
                                        >
                                            {item}
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;
