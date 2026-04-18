import React from "react";
import { motion } from "framer-motion";
import { Instagram, Facebook, Linkedin, Send } from "lucide-react";

const XLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor" stroke="none">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.006 3.75H5.039z" />
    </svg>
);

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        Product: ["Features", "Pricing", "Case Studies", "Reviews", "Updates"],
        Company: ["About", "Careers", "Press", "News", "Contact"],
        Resources: ["Blog", "Newsletter", "Help Center", "Tutorials", "API"],
    };

    const socialLinks = [
        { icon: Instagram, href: "https://www.instagram.com/techvaseegrah/", label: "Instagram" },
        { icon: XLogo, href: "https://x.com/Tech_Vaseegrah", label: "X" },
        { icon: Facebook, href: "https://www.facebook.com/people/Tech-Vaseegrah/", label: "Facebook" },
        { icon: Linkedin, href: "https://www.linkedin.com/company/tech-vaseegrah/", label: "LinkedIn" },
    ];

    return (
        <footer className="bg-gradient-to-br from-[#f58e17] via-[#f05a28] to-[#d12502] text-white relative overflow-hidden">
            <div className="w-full px-6 md:px-12 lg:px-24 py-8 md:py-10 relative">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-x-8 gap-y-6 md:gap-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-2 space-y-4"
                    >
                        <motion.a
                            href="/"
                            className="flex items-center space-x-2"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <div className="bg-white rounded-xl p-1.5 shadow-sm">
                                <img src="/icons/logo.png" alt="Instaxbot Logo" className="w-8 h-8 object-contain" />
                            </div>
                            <div className="flex items-center">
                                <span className="text-xl font-black text-white tracking-tight">INSTA</span>
                                <span className="text-xl font-bold text-white/90 tracking-tight ml-0.5">XBOT</span>
                            </div>
                        </motion.a>
                        <p className="text-white/80 max-w-sm leading-relaxed text-sm">
                            Empowering creators with AI-powered Instagram growth 
                            and smart chat automation for businesses worldwide.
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

                    {Object.entries(footerLinks).map(([category, links], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="lg:col-span-1"
                        >
                            <h3 className="text-xs font-black text-white uppercase tracking-widest mb-3 md:mb-4">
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

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="lg:col-span-1"
                    >
                        <h3 className="text-xs font-black text-white uppercase tracking-widest mb-3 md:mb-4">
                            Newsletter
                        </h3>
                        <p className="text-[11px] text-white/80 mb-3 md:mb-4 leading-relaxed">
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

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mt-8 md:mt-10 border-t border-white/20 pt-4 md:pt-6"
                >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div className="flex flex-col items-start gap-4">
                            <div className="bg-white rounded-lg overflow-hidden border-y-[6px] border-x-[8px] border-white">
                                <img
                                    src="/techvaseegrah.jpg.png?v=3"
                                    alt="Tech Vaseegrah"
                                    className="block h-auto w-full max-w-[120px] object-contain scale-[1.15]"
                                />
                            </div>
                            <p className="text-white/60 text-sm">
                                © {currentYear} Instaxbot. All rights reserved.
                            </p>
                        </div>
                        <div className="mt-2 sm:mt-0">
                            <ul className="flex space-x-8">
                                {[
                                    { label: "Privacy Policy", href: "/privacy-policy" },
                                    { label: "Terms of Service", href: "/terms-of-service" },
                                ].map((item) => (
                                    <motion.li
                                        key={item.label}
                                        whileHover={{ y: -2 }}
                                    >
                                        <a
                                            href={item.href}
                                            className="text-sm text-white/60 hover:text-white transition-colors"
                                        >
                                            {item.label}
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
