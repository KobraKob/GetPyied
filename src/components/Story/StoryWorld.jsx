import React from 'react'
import { motion } from 'framer-motion'
import { getTheme } from '../../data/storyThemes'
import { Scroll } from 'lucide-react'

export default function StoryWorld({ storyState }) {
    if (!storyState) {
        return (
            <div className="h-full bg-background-lighter flex items-center justify-center">
                <div className="text-gray-500">Loading your story...</div>
            </div>
        )
    }

    const theme = getTheme(storyState.theme)
    const recentNarrative = storyState.narrative.slice(-6) // Last 6 story entries

    return (
        <div className="h-full bg-gradient-to-br from-background to-background-lighter flex flex-col overflow-hidden">
            {/* Header */}
            <div className="px-4 py-3 bg-background/80 backdrop-blur-sm border-b border-white/10">
                <div className="flex items-center gap-2 mb-2">
                    <Scroll className="w-5 h-5 text-secondary" />
                    <span className="text-lg font-bold">{theme.name}</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                    <span className="text-gray-400">
                        📍 {storyState.currentLocation}
                    </span>
                    <span className="text-gray-400">
                        Chapter {storyState.currentChapter}
                    </span>
                </div>
            </div>

            {/* Story Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <div className="glass-card mb-4">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
                        <h3 className="font-bold text-lg">{storyState.characterName}</h3>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-sm">
                        <div className="bg-background/50 rounded-lg p-2">
                            <div className="text-gray-500 text-xs">Health</div>
                            <div className="font-bold text-green-400">{storyState.stats?.health || 100}</div>
                        </div>
                        <div className="bg-background/50 rounded-lg p-2">
                            <div className="text-gray-500 text-xs">Strength</div>
                            <div className="font-bold text-red-400">{storyState.stats?.strength || 10}</div>
                        </div>
                        <div className="bg-background/50 rounded-lg p-2">
                            <div className="text-gray-500 text-xs">Intelligence</div>
                            <div className="font-bold text-blue-400">{storyState.stats?.intelligence || 10}</div>
                        </div>
                    </div>
                </div>

                {/* Narrative */}
                <div className="space-y-3">
                    {recentNarrative.map((text, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass rounded-lg p-4 text-gray-200 leading-relaxed"
                        >
                            {text}
                        </motion.div>
                    ))}
                </div>

                {/* Inventory */}
                {storyState.inventory && storyState.inventory.length > 0 && (
                    <div className="mt-6 glass-card">
                        <h4 className="font-bold mb-2 text-sm text-gray-400">Inventory</h4>
                        <div className="flex flex-wrap gap-2">
                            {storyState.inventory.map((item, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-primary/20 rounded-full text-sm border border-primary/50"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
