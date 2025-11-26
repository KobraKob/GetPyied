import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Code2, Gamepad2, Trophy, Sparkles } from 'lucide-react'

export default function Landing() {
    const navigate = useNavigate()

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background-lighter to-background">
            {/* Hero Section */}
            <div className="relative overflow-hidden">
                {/* Animated background particles */}
                <div className="absolute inset-0 overflow-hidden">
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-2 h-2 bg-primary rounded-full"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                            }}
                            animate={{
                                y: [0, -30, 0],
                                opacity: [0.2, 0.8, 0.2],
                            }}
                            transition={{
                                duration: 3 + Math.random() * 2,
                                repeat: Infinity,
                                delay: Math.random() * 2,
                            }}
                        />
                    ))}
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <h1 className="text-6xl md:text-8xl font-extrabold mb-6">
                            <span className="text-gradient">GetPyied</span>
                        </h1>
                        <p className="text-2xl md:text-3xl text-gray-300 mb-4 font-semibold">
                            Code Your Story, Learn Python
                        </p>
                        <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12">
                            The only Python learning platform where <strong>you build your own game</strong> while learning.
                            Every lesson adds to YOUR interactive story. By lesson 20, you'll have a playable text-adventure!
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => navigate('/signup')}
                                className="btn-primary text-lg px-8 py-4 shadow-xl"
                            >
                                Start Your Adventure 🚀
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => navigate('/login')}
                                className="btn-secondary text-lg px-8 py-4"
                            >
                                Login
                            </motion.button>
                        </div>
                    </motion.div>

                    {/* Feature Cards */}
                    <div className="grid md:grid-cols-3 gap-8 mt-20">
                        <FeatureCard
                            icon={<Code2 className="w-12 h-12" />}
                            title="Real Python Code"
                            description="Write actual Python in your browser. Powered by WebAssembly."
                            delay={0.2}
                        />
                        <FeatureCard
                            icon={<Gamepad2 className="w-12 h-12" />}
                            title="Your Own Game"
                            description="Every lesson builds YOUR story. Variables name characters. Loops create battles."
                            delay={0.4}
                        />
                        <FeatureCard
                            icon={<Trophy className="w-12 h-12" />}
                            title="Gamified Learning"
                            description="Earn badges, level up, unlock story elements. Daily streaks keep you motivated."
                            delay={0.6}
                        />
                    </div>
                </div>
            </div>

            {/* How It Works */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl font-bold text-center mb-12 text-gradient">
                        How It Works
                    </h2>
                    <div className="glass-card max-w-3xl mx-auto">
                        <ol className="space-y-6 text-lg">
                            <li className="flex items-start">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center mr-4 font-bold">1</span>
                                <div>
                                    <strong>Choose Your Theme:</strong> Fantasy Quest, Space Adventure, Mystery Detective, or Cyberpunk
                                </div>
                            </li>
                            <li className="flex items-start">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center mr-4 font-bold">2</span>
                                <div>
                                    <strong>Learn Python Concepts:</strong> Each lesson teaches a new skill (variables, loops, functions)
                                </div>
                            </li>
                            <li className="flex items-start">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center mr-4 font-bold">3</span>
                                <div>
                                    <strong>Build Your Story:</strong> Your code creates characters, battles, choices - your unique narrative
                                </div>
                            </li>
                            <li className="flex items-start">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center mr-4 font-bold">4</span>
                                <div>
                                    <strong>Complete Your Game:</strong> By lesson 20, you have a fully functional text-adventure you coded!
                                </div>
                            </li>
                        </ol>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

function FeatureCard({ icon, title, description, delay }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay }}
            className="glass-card text-center hover:scale-105 transition-transform duration-200"
        >
            <div className="flex justify-center mb-4 text-primary">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-gray-400">{description}</p>
        </motion.div>
    )
}
