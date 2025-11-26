import React from 'react'
import { Lightbulb, BookOpen } from 'lucide-react'

export default function HintsPanel({ lesson, showHint, onShowHint }) {
    if (!lesson) return null

    return (
        <div className="h-full bg-background-lighter flex flex-col">
            <div className="px-4 py-3 bg-background border-b border-white/10">
                <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-accent" />
                    <span className="text-sm font-semibold">Mission & Hints</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
                {/* Mission */}
                <div className="glass-card">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">🎯</span>
                        <h3 className="font-bold">Mission</h3>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{lesson.mission}</p>
                </div>

                {/* Concept */}
                <div className="glass-card">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">💡</span>
                        <h3 className="font-bold">Concept</h3>
                    </div>
                    <div
                        className="text-gray-300 leading-relaxed prose prose-invert prose-sm"
                        dangerouslySetInnerHTML={{ __html: lesson.concept.replace(/\*\*(.*?)\*\*/g, '<strong class="text-primary">$1</strong>') }}
                    />
                </div>

                {/* Hints */}
                <div className="glass-card">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <Lightbulb className="w-5 h-5 text-yellow-400" />
                            <h3 className="font-bold">Hints</h3>
                        </div>
                        {!showHint && lesson.hints && lesson.hints.length > 0 && (
                            <button
                                onClick={onShowHint}
                                className="text-xs px-3 py-1 bg-yellow-500/20 rounded-full hover:bg-yellow-500/30 transition"
                            >
                                Show Hint
                            </button>
                        )}
                    </div>

                    {showHint && lesson.hints && lesson.hints.length > 0 ? (
                        <div className="space-y-2">
                            {lesson.hints.map((hint, index) => (
                                <div
                                    key={index}
                                    className="bg-yellow-500/10 border-l-4 border-yellow-500 p-3 rounded text-sm"
                                >
                                    {hint}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 italic text-sm">
                            Stuck? Click "Show Hint" for help!
                        </p>
                    )}
                </div>

                {/* Rewards */}
                <div className="glass-card">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">🎁</span>
                        <h3 className="font-bold">Rewards</h3>
                    </div>
                    <div className="flex gap-4 text-sm">
                        <div className="flex items-center gap-1">
                            <span className="text-purple-400">⚡</span>
                            <span>{lesson.xpReward} XP</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="text-cyan-400">🪙</span>
                            <span>{lesson.tokensReward} Tokens</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
