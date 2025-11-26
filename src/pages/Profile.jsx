import React from 'react'
import { motion } from 'framer-motion'
import { User, Trophy, Zap, Flame } from 'lucide-react'

export default function Profile() {
    // This is a placeholder - full implementation would fetch user data
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background-lighter to-background p-8">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card mb-8"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                            <User className="w-10 h-10" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">Your Profile</h1>
                            <p className="text-gray-400">Level 1 - Novice Coder</p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        <StatCard icon={<Trophy />} label="Lessons Completed" value="0 / 20" />
                        <StatCard icon={<Zap />} label="Story Tokens" value="0" />
                        <StatCard icon={<Flame />} label="Day Streak" value="1" />
                    </div>
                </motion.div>

                <div className="glass-card">
                    <h2 className="text-2xl font-bold mb-4">Your Journey</h2>
                    <p className="text-gray-400">Complete lessons to see your progress here!</p>
                </div>
            </div>
        </div>
    )
}

function StatCard({ icon, label, value }) {
    return (
        <div className="bg-background-lighter rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
                <div className="text-primary">{icon}</div>
                <div className="text-sm text-gray-400">{label}</div>
            </div>
            <div className="text-2xl font-bold">{value}</div>
        </div>
    )
}
