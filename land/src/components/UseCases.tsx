import { motion, useTransform } from 'framer-motion';
import { ShoppingBag, Coffee, Shirt, Camera, Gift, Cake, Heart, MessageCircle } from 'lucide-react';
import { useMouseParallax } from '../hooks/useMouseParallax';

const useCases = [
    {
        icon: ShoppingBag,
        title: 'E-commerce Stores',
        description: 'Handle product inquiries and orders automatically',
        username: 'VaseegrahVeda',
        likes: '1M',
        comments: 1200,
        timeAgo: '2 hours ago',
        image: './E-commerce store.webp',
    },
    {
        icon: Coffee,
        title: 'Cafes & Restaurants',
        description: 'Manage table reservations and food orders efficiently',
        username: 'cafe_insider',
        likes: '1.8K',
        comments: 89,
        timeAgo: '4 hours ago',
        image: './cafe.jpg',
    },
    {
        icon: Shirt,
        title: 'Fashion Boutiques',
        description: 'Answer sizing questions and process clothing orders',
        username: 'fashion_tech',
        likes: '3.2K',
        comments: 156,
        timeAgo: '6 hours ago',
        image: './fashion.jpg',
    },
    {
        icon: Camera,
        title: 'Photography Studios',
        description: 'Book photography sessions and manage client inquiries',
        username: 'photo_master',
        likes: '1.6K',
        comments: 92,
        timeAgo: '8 hours ago',
        image: './photography.jpg',
    },
    {
        icon: Gift,
        title: 'Gift Shops',
        description: 'Handle custom gift requests and delivery scheduling',
        username: 'gift_guru',
        likes: '1.2K',
        comments: 67,
        timeAgo: '12 hours ago',
        image: './gift.jpg',
    },
    {
        icon: Cake,
        title: 'Bakeries',
        description: 'Process cake orders and custom dessert requests',
        username: 'bakery_boss',
        likes: '2.8K',
        comments: 134,
        timeAgo: '1 day ago',
        image: './cookie.jpg',
    },
];

// Duplicate for seamless infinite loop
const marqueeItems = [...useCases, ...useCases];

const Card = ({ useCase, mouseX, mouseY }: { useCase: typeof useCases[0], mouseX: any, mouseY: any }) => {
    const x = useTransform(mouseX, [0, 1], [-10, 10]);
    const y = useTransform(mouseY, [0, 1], [-5, 5]);

    return (
        <motion.div
            style={{ x, y }}
            className="w-64 md:w-72 flex-shrink-0 bg-white rounded-[1.5rem] shadow-lg shadow-orange-900/5 overflow-hidden border border-orange-50 hover:border-orange-200 transition-all duration-300 group mx-2 md:mx-3"
        >
            {/* Header */}
            <div className="p-3 md:p-4 flex items-center space-x-3 border-b border-gray-50">
                <div className="w-9 h-9 md:w-11 md:h-11 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center shadow-md shadow-orange-200 flex-shrink-0">
                    <useCase.icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </div>
                <div className="min-w-0">
                    <p className="text-xs md:text-sm font-black text-gray-900 truncate">@{useCase.username}</p>
                    <p className="text-[9px] md:text-[10px] uppercase font-bold text-orange-500 tracking-widest">{useCase.timeAgo}</p>
                </div>
            </div>

            {/* Image */}
            <div className="relative aspect-[3/2] overflow-hidden bg-gray-100">
                <img
                    src={useCase.image}
                    alt={useCase.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* Actions */}
            <div className="px-4 pt-3 flex items-center space-x-3">
                <button className="text-gray-700 hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                </button>
                <button className="text-gray-700 hover:text-orange-500 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                </button>
            </div>

            {/* Caption */}
            <div className="p-4 pt-2">
                <h4 className="font-black text-sm md:text-base text-gray-900">{useCase.title}</h4>
                <p className="mt-1 text-xs md:text-sm text-gray-500 leading-relaxed line-clamp-2">{useCase.description}</p>
                <div className="mt-2 flex items-center space-x-2 text-[10px] md:text-xs font-bold">
                    <span className="text-gray-800">{useCase.likes} likes</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-orange-500">{useCase.comments} comments</span>
                </div>
            </div>
        </motion.div>
    );
};

const UseCases = () => {
    const { mouseX, mouseY, handleMouseMove, handleMouseLeave } = useMouseParallax();

    return (
        <section
            id="use-cases"
            className="py-24 bg-gradient-to-b from-white to-orange-50/50 overflow-hidden"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-1.5 bg-orange-50 border border-orange-100 rounded-full text-orange-600 font-bold text-sm tracking-wider mb-4">
                        PERFECT FOR EVERY BUSINESS
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-black text-gray-900 leading-tight">
                        See how businesses use{' '}
                        <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                            Instaxbot
                        </span>
                    </h2>
                    <p className="mt-4 text-base sm:text-lg text-gray-500 max-w-2xl mx-auto">
                        See how different businesses are using Instaxbot to automate their Instagram growth.
                    </p>
                </motion.div>
            </div>

            {/* Infinite marquee — full bleed */}
            <div className="relative w-full">
                {/* Fade edges - reduced on mobile */}
                <div className="absolute left-0 top-0 bottom-0 w-12 md:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-12 md:w-24 bg-gradient-to-l from-orange-50/50 to-transparent z-10 pointer-events-none" />

                <div className="overflow-hidden">
                    <div
                        className="flex"
                        style={{
                            animation: 'marquee 30s linear infinite',
                            width: 'max-content',
                        }}
                    >
                        {marqueeItems.map((useCase, i) => (
                            <Card key={i} useCase={useCase} mouseX={mouseX} mouseY={mouseY} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Keyframe injected via style tag */}
            <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
        </section>
    );
};

export default UseCases;