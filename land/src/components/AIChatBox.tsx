import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MoreHorizontal, Send, Loader2, MessageCircle, X, ExternalLink, CreditCard, LogIn } from "lucide-react";
import { scrollToSection } from "../utils/navigation";

interface Message {
    id: string;
    type: "user" | "client";
    content: string;
    timestamp: string;
}

const API_KEY = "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";
const SYSTEM_PROMPT = `You are a helpful and persuasive AI assistant for Instaxbot, an AI-powered Instagram growth and chat automation SaaS platform. 
Your primary goal is to help users understand how our web application can supercharge their Instagram business by automating DMs, recovering lost sales, and turning followers into customers 24/7 on autopilot.

Instaxbot is a powerful SaaS tool designed specifically for Instagram creators and businesses. It connects directly to your Instagram account to provide intelligent automation.

Core Information you MUST provide when asked:
- **Login**: Users can log in or sign up at https://app.instaxbot.com/login
- **Pricing Plans**:
    - **Basic (Free Trial)**: Includes Comments Automation, Story Comments Automation, and 24/7 Support.
    - **Professional (₹999/month)**: Includes Advanced AI Auto-Replies, Comment Automation via DM, Product Catalogue in Carousel Format, and Unlimited Contacts & DM/Comments Automation.

Key Benefits:
- Smart Auto Replies: Responds instantly with AI, speeding up responses by 45%.
- Human Agents: Seamless switch to real people, ensuring 92% order accuracy.
- Product Catalogue: Showcases products in chat, allowing you to handle 3x more customers.
- Comment Automation: Turns comments into leads via DM, saving up to 20 hours each week.
- Story Replies Automation: Instantly replies to story engagements, boosting engagement by 60%.
- Chat to Checkout: Enables purchases directly in chat, increasing conversions by 25%.

If asked what you understand or what you can do, list these features and provide the login/pricing details. Redirect off-topic questions politely back to Instaxbot features.`;

const QUICK_QUESTIONS = [
    "What is Instaxbot?",
    "How do I login?",
    "What are the pricing plans?",
    "How to automate DMs?",
    "What can you do?",
];

const AIChatBox = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            type: "client",
            content: "👋 Hey there! I am the Instaxbot AI here to help. How can I assist you with your Instagram growth today?",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsMounted(true);
    }, []);
    
    // Lock scroll on mobile when chat is open
    useEffect(() => {
        if (isOpen && window.innerWidth < 640) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    // Auto-scroll disabled per user request
    // useEffect(() => {
    //     scrollToBottom();
    // }, [messages, isLoading]);

    const handleSend = async (customInput?: string) => {
        const messageText = customInput || input;
        if (!messageText.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            type: "user",
            content: messageText.trim(),
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, userMsg]);
        if (!customInput) setInput("");
        setIsLoading(true);

        try {
            // Build previous context
            const apiMessages = [
                { role: "system", content: SYSTEM_PROMPT },
                ...messages.map(m => ({
                    role: m.type === "client" ? "assistant" : "user",
                    content: m.content
                })),
                { role: "user", content: userMsg.content }
            ];

            const response = await fetch("/api/groq/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${API_KEY}`
                },
                body: JSON.stringify({
                    model: "llama-3.1-8b-instant",
                    messages: apiMessages,
                    max_tokens: 150,
                    temperature: 0.7
                })
            });

            if (!response.ok) {
                const errorData = await response.text();
                throw new Error(`Groq API error (${response.status}): ${errorData}`);
            }

            const data = await response.json();
            const botResponseText = data.choices[0].message.content;

            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                type: "client",
                content: botResponseText,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            setMessages(prev => [...prev, botMsg]);
        } catch (error: any) {
            console.error("Error fetching AI response:", error);

            // Log the exact error message if available for debugging
            if (error.message) {
                console.error("Detailed Error Message:", error.message);
            }

            const errorMsg: Message = {
                id: (Date.now() + 1).toString(),
                type: "client",
                content: `Oops! We hit a snag: ${error.message || "Unknown Error"}. Please try again later. 😅`,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleSend();
        }
    };

    const renderMessageContent = (content: string) => {
        const urlRegex = /(https?:\/\/[^\s]+)/g;
        const parts = content.split(urlRegex);

        return parts.map((part, i) => {
            if (part.match(urlRegex)) {
                return (
                    <a
                        key={i}
                        href={part}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white underline hover:text-white/80 transition-colors font-medium break-all"
                    >
                        {part}
                    </a>
                );
            }
            return part;
        });
    };

    const renderActionButtons = (message: Message) => {
        if (message.type !== "client") return null;

        const hasLogin = message.content.toLowerCase().includes("login") || message.content.includes("https://app.instaxbot.com/login");
        const hasPricing = message.content.toLowerCase().includes("pricing") || message.content.toLowerCase().includes("pro plan");

        if (!hasLogin && !hasPricing) return null;

        return (
            <div className="mt-3 flex flex-col space-y-2 w-full">
                {hasLogin && (
                    <motion.a
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        href="https://app.instaxbot.com/login"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center space-x-2 py-2.5 px-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-orange-500/20 group transition-all"
                    >
                        <LogIn className="w-3.5 h-3.5" />
                        <span>Login to Instaxbot</span>
                        <ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </motion.a>
                )}
                {hasPricing && (
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                            setIsOpen(false);
                            setTimeout(() => scrollToSection("pricing"), 300);
                        }}
                        className="flex items-center justify-center space-x-2 py-2.5 px-4 bg-white text-gray-800 border border-gray-200 rounded-xl text-xs font-bold shadow-sm hover:border-orange-200 hover:bg-orange-50 transition-all"
                    >
                        <CreditCard className="w-3.5 h-3.5 text-orange-500" />
                        <span>See Pricing Plans</span>
                    </motion.button>
                )}
            </div>
        );
    };

    if (!isMounted) return null;

    return createPortal(
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
                        className="fixed inset-0 sm:inset-auto sm:absolute sm:bottom-20 sm:right-0 w-full sm:w-[420px] h-full sm:h-[600px] bg-white shadow-2xl flex flex-col sm:rounded-2xl overflow-hidden border-none sm:border border-gray-100 pointer-events-auto"
                    >
                        {/* Header */}
                        <div className="px-4 py-4 sm:py-3 border-b flex items-center justify-between bg-gradient-to-r from-orange-500 to-red-600 sticky top-0 z-10 text-white shadow-sm">
                            <div className="flex items-center space-x-3">
                                <ArrowLeft
                                    className="w-6 h-6 sm:w-5 sm:h-5 cursor-pointer hover:opacity-80 transition-transform active:scale-90"
                                    onClick={() => setIsOpen(false)}
                                />
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 rounded-full bg-white p-[2px]">
                                        <img
                                            src="https://ui-avatars.com/api/?name=Instax+Bot&background=e2e8f0&color=ea580c"
                                            alt="Instaxbot AI"
                                            className="w-full h-full rounded-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-sm">Instaxbot AI</h3>
                                        <p className="text-xs text-white/80">Always active</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto px-4 py-4 bg-[#FAFAFA] bg-opacity-95 relative flex flex-col space-y-4">
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-50/20 to-red-50/20 pointer-events-none" />
                            <AnimatePresence>
                                {messages.map((message) => (
                                    <motion.div
                                        key={message.id}
                                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        className={`flex ${message.type === "user" ? "justify-end" : "justify-start"} z-10`}
                                    >
                                        <div className={`max-w-[75%] flex flex-col ${message.type === "user" ? "items-end" : "items-start"}`}>
                                            <div
                                                className={`px-4 py-2.5 rounded-2xl text-[14px] shadow-sm leading-relaxed ${message.type === "user"
                                                    ? "bg-gradient-to-br from-orange-500 to-red-600 text-white rounded-tr-sm"
                                                    : "bg-white text-gray-800 border border-gray-100 rounded-tl-sm"
                                                    }`}
                                            >
                                                <div className="whitespace-pre-wrap">
                                                    {message.type === "user" ? message.content : renderMessageContent(message.content)}
                                                </div>
                                                {renderActionButtons(message)}
                                            </div>
                                            <span className="text-[10px] text-gray-400 mt-1 px-1">{message.timestamp}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {isLoading && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex justify-start z-10"
                                >
                                    <div className="max-w-[75%] bg-white text-gray-800 border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex items-center space-x-2">
                                        <Loader2 className="w-4 h-4 text-orange-500 animate-spin" />
                                        <span className="text-xs text-gray-400">Typing...</span>
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} className="h-2" />
                        </div>

                        {/* Quick Action Chips */}
                        <div className="px-4 py-2 border-t bg-white overflow-x-auto whitespace-nowrap scrollbar-hide flex space-x-2">
                            {QUICK_QUESTIONS.map((question, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleSend(question)}
                                    disabled={isLoading}
                                    className="px-3 py-1.5 rounded-full border border-gray-200 text-xs font-medium text-gray-600 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200 transition-all flex-shrink-0 disabled:opacity-50"
                                >
                                    {question}
                                </button>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="px-4 py-3 border-t bg-white sticky bottom-0">
                            <div className="flex items-center space-x-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Ask about our AI features..."
                                    className="flex-1 bg-gray-50 px-4 py-3 sm:py-2.5 rounded-full text-sm text-gray-700 border border-gray-200 outline-none focus:border-orange-500 transition-colors"
                                />
                                <button
                                    onClick={() => handleSend()}
                                    disabled={!input.trim() || isLoading}
                                    className="p-2.5 rounded-full bg-gradient-to-r from-orange-500 to-red-600 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Action Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-2xl flex items-center justify-center hover:shadow-orange-500/30 transition-all pointer-events-auto"
            >
                {isOpen ? (
                    <X className="w-7 h-7 sm:w-8 sm:h-8" />
                ) : (
                    <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8" />
                )}
            </motion.button>
        </div>
        ,
        document.body
    );
};

export default AIChatBox;
