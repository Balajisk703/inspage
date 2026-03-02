import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useMouseParallax } from "../hooks/useMouseParallax";

const testimonials = [
    {
        name: "BLACKLOVERS",
        role: "Clothing Owner",
        content:
            "Instaxbot transformed how we handle Instagram messages. Our response time improved by 80% and sales increased significantly! It's been a complete game-changer for our brand.",
    },
    {
        name: "NOTTAM",
        role: "Footwear Owner",
        content:
            "The automated responses are incredibly natural. Our customers can't tell they're talking to a bot initially. Managing orders and enquiries has never been this effortless.",
    },
    {
        name: "VASEEGRAH VEDA",
        role: "Herbal Products",
        content:
            "Managing orders through Instagram has never been easier. Instaxbot handles everything automatically and keeps our customers informed around the clock.",
    },
];

const AUTO_INTERVAL = 6000;

const variants = {
    enter: (direction: number) => ({
        x: direction > 0 ? 300 : -300,
        opacity: 0,
        scale: 0.9,
    }),
    center: {
        zIndex: 1,
        x: 0,
        opacity: 1,
        scale: 1,
    },
    exit: (direction: number) => ({
        zIndex: 0,
        x: direction < 0 ? 300 : -300,
        opacity: 0,
        scale: 0.9,
    }),
};

const Testimonials = () => {
    const [[page, direction], setPage] = useState([0, 0]);
    const { mouseX, mouseY, handleMouseMove, handleMouseLeave } = useMouseParallax();
    const total = testimonials.length;
    const active = (page % total + total) % total;

    const paginate = useCallback((newDirection: number) => {
        setPage([page + newDirection, newDirection]);
    }, [page]);

    useEffect(() => {
        const t = setInterval(() => paginate(1), AUTO_INTERVAL);
        return () => clearInterval(t);
    }, [paginate]);

    // Indices for the 3 visible cards
    const indices = [
        (active - 1 + total) % total,
        active,
        (active + 1) % total,
    ];

    return (
        <section
            id="testimonials"
            className="py-24 bg-gradient-to-b from-white to-orange-50/50 px-4 sm:px-6 lg:px-8 overflow-hidden text-gray-900"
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
                        TESTIMONIALS
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-black text-gray-900 leading-tight">
                        Loved by{" "}
                        <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                            Businesses
                        </span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-500">
                        See what our customers have to say about Instaxbot
                    </p>
                </motion.div>

                {/* Carousel Container */}
                <div className="relative flex items-center justify-center">
                    {/* Controls - Desktop (Absolute) / Mobile (Bottom) */}
                    <div className="hidden lg:block">
                        <button
                            onClick={() => paginate(-1)}
                            className="absolute left-[-60px] top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1 text-gray-400 hover:text-orange-500 transition-colors group"
                        >
                            <ArrowLeft className="w-8 h-8 group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => paginate(1)}
                            className="absolute right-[-60px] top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1 text-gray-400 hover:text-orange-500 transition-colors group"
                        >
                            <ArrowRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Cards Window */}
                    <div className="w-full relative min-h-[400px] flex items-center justify-center">
                        <AnimatePresence initial={false} custom={direction} mode="popLayout">
                            <motion.div
                                key={page}
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{
                                    x: { type: "spring", stiffness: 300, damping: 30 },
                                    opacity: { duration: 0.2 },
                                }}
                                drag="x"
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={1}
                                onDragEnd={(e, { offset, velocity }) => {
                                    const swipe = Math.abs(offset.x) > 50 || Math.abs(velocity.x) > 500;
                                    if (swipe) {
                                        paginate(offset.x > 0 ? -1 : 1);
                                    }
                                }}
                                className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch"
                            >
                                {indices.map((tIdx, pos) => (
                                    <TestimonialCard
                                        key={tIdx}
                                        t={testimonials[tIdx]}
                                        isCenter={pos === 1}
                                        pos={pos}
                                        mouseX={mouseX}
                                        mouseY={mouseY}
                                    />
                                ))}

                                {/* Mobile View - Single Card */}
                                <div className="md:hidden flex flex-col rounded-3xl p-8 bg-gradient-to-br from-orange-500 to-red-600 border-transparent shadow-2xl border-2 h-[420px]">
                                    <div className="text-5xl font-sans text-white/30 leading-none mb-4">❝</div>
                                    <p className="text-white font-medium text-lg leading-relaxed flex-1 overflow-y-auto pr-2 custom-scrollbar">"{testimonials[active].content}"</p>
                                    <div className="mt-6 border-t border-white/10 pt-4">
                                        <p className="font-black tracking-widest text-sm uppercase text-white">{testimonials[active].name}</p>
                                        <p className="text-xs mt-1 font-bold text-orange-100">{testimonials[active].role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Navigation Dot Indicators */}
                <div className="flex justify-center items-center gap-3 mt-12 pb-4">
                    <button onClick={() => paginate(-1)} className="lg:hidden p-3 text-gray-400">
                        <ArrowLeft size={20} />
                    </button>
                    <div className="flex gap-2.5">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => {
                                    const diff = i - active;
                                    if (diff !== 0) paginate(diff);
                                }}
                                className={`rounded-full transition-all duration-500 ${i === active
                                    ? "w-8 h-2.5 bg-gradient-to-r from-orange-500 to-red-600 shadow-lg shadow-orange-500/30"
                                    : "w-2.5 h-2.5 bg-orange-200 hover:bg-orange-300"
                                    }`}
                            />
                        ))}
                    </div>
                    <button onClick={() => paginate(1)} className="lg:hidden p-3 text-gray-400">
                        <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        </section>
    );
};

const TestimonialCard = ({ t, isCenter, pos, mouseX, mouseY }: any) => {
    const x = useTransform(mouseX, [0, 1], [(pos - 1) * -15, (pos - 1) * 15]);
    const y = useTransform(mouseY, [0, 1], [isCenter ? -10 : 10, isCenter ? 10 : -10]);

    return (
        <motion.div
            style={{ x, y }}
            className={`relative flex flex-col rounded-3xl p-10 transition-all duration-500 border-2 hidden md:flex min-h-[420px] ${isCenter
                ? "bg-gradient-to-br from-orange-500 to-red-600 border-transparent shadow-2xl shadow-orange-500/30 scale-105 z-10"
                : "bg-white border-orange-200 shadow-lg scale-95 z-0"
                } ${pos === 0 || pos === 2 ? "md:flex" : ""}`}
        >
            <div className={`text-6xl font-sans leading-none mb-4 select-none ${isCenter ? "text-white/30" : "text-orange-200"}`}>
                ❝
            </div>
            <p className={`flex-1 text-lg leading-relaxed ${isCenter ? "text-white font-medium" : "text-gray-700 font-normal"}`}>
                "{t.content}"
            </p>
            <div className={`mt-8 border-t pt-6 ${isCenter ? "border-white/10" : "border-gray-100"}`}>
                <p className={`font-black tracking-widest text-sm uppercase ${isCenter ? "text-white" : "text-gray-900"}`}>
                    {t.name}
                </p>
                <p className={`text-xs mt-1 font-bold ${isCenter ? "text-orange-100" : "text-orange-600"}`}>
                    {t.role}
                </p>
            </div>
            {isCenter && (
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-t-[20px] border-t-red-600" />
            )}
        </motion.div>
    );
};

export default Testimonials;
