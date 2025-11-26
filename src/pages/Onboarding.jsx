import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { supabase } from '../lib/supabase'
import { getAllThemes } from '../data/storyThemes'
import { initializeStory } from '../lib/storyEngine'
import { saveStoryState } from '../lib/database'

export default function Onboarding() {
    const navigate = useNavigate()
    const [step, setStep] = useState(1)
    const [characterName, setCharacterName] = useState('')
    const [selectedTheme, setSelectedTheme] = useState(null)
    const [loading, setLoading] = useState(false)
    const themes = getAllThemes()

    useEffect(() => {
        // Check if user has already completed onboarding
        checkOnboardingStatus()
    }, [])

    const checkOnboardingStatus = async () => {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return

        const { data: profile } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('id', user.id)
            .single()

        if (profile && profile.selected_theme) {
            // Already onboarded
            navigate('/learn')
        }
    }

    const handleStart = async () => {
        if (!characterName || !selectedTheme) return

        setLoading(true)
        const { data: { user } } = await supabase.auth.getUser()

        try {
            // Create or update user profile
            const { error: profileError } = await supabase
                .from('user_profiles')
                .upsert({
                    id: user.id,
                    selected_theme: selectedTheme,
                    character_name: characterName,
                    level: 1,
                    xp: 0,
                    streak_days: 1,
                    last_active_date: new Date().toISOString().split('T')[0],
                    story_tokens: 0,
                })

            if (profileError) throw profileError

            // Initialize story
            const initialStory = initializeStory(selectedTheme, characterName)
            await saveStoryState(user.id, initialStory)

            navigate('/learn')
        } catch (error) {
            console.error('Onboarding error:', error)
            alert('Error starting your adventure. Please try again.')
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background-lighter to-background p-4">
            <div className="max-w-4xl mx-auto pt-12">
                {step === 1 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <h1 className="text-5xl font-extrabold mb-6 text-gradient">
                            Welcome, Future Python Master!
                        </h1>
                        <p className="text-xl text-gray-300 mb-12">
                            You're about to code your first story. Let's begin by creating your character!
                        </p>

                        <div className="glass-card max-w-md mx-auto">
                            <label className="block text-left mb-2 font-semibold">What is your character's name?</label>
                            <input
                                type="text"
                                value={characterName}
                                onChange={(e) => setCharacterName(e.target.value)}
                                placeholder="Enter your hero's name..."
                                className="w-full px-4 py-3 bg-background-lighter border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary mb-6"
                            />

                            <button
                                onClick={() => setStep(2)}
                                disabled={!characterName}
                                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Continue
                            </button>
                        </div>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h1 className="text-4xl font-bold mb-6 text-center text-gradient">
                            Choose Your Story Theme
                        </h1>
                        <p className="text-lg text-gray-300 mb-8 text-center">
                            Each theme offers a unique world to explore while learning Python
                        </p>

                        <div className="grid md:grid-cols-2 gap-6 mb-8">
                            {themes.map((theme) => (
                                <motion.div
                                    key={theme.id}
                                    whileHover={{ scale: 1.02 }}
                                    onClick={() => setSelectedTheme(theme.id)}
                                    className={`glass-card cursor-pointer transition-all ${selectedTheme === theme.id
                                            ? 'ring-4 ring-primary glow-primary'
                                            : 'hover:ring-2 hover:ring-white/30'
                                        }`}
                                >
                                    <div className="text-5xl mb-4">{theme.icon}</div>
                                    <h3 className="text-2xl font-bold mb-2">{theme.name}</h3>
                                    <p className="text-gray-400 mb-4">{theme.description}</p>
                                    <div className="text-sm text-gray-500">
                                        Setting: {theme.starter.setting}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex gap-4 justify-center">
                            <button
                                onClick={() => setStep(1)}
                                className="px-6 py-3 bg-background-lighter hover:bg-background rounded-lg transition"
                            >
                                Back
                            </button>
                            <button
                                onClick={handleStart}
                                disabled={!selectedTheme || loading}
                                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed px-8"
                            >
                                {loading ? 'Starting Adventure...' : 'Begin Coding!'}
                            </button>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    )
}
