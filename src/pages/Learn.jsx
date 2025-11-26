import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '../lib/supabase'
import { runPythonCode, getPythonVariables } from '../lib/pyodide-loader'
import { getLesson, getNextLesson } from '../data/lessons'
import { updateStoryFromLesson } from '../lib/storyEngine'
import { loadStoryState, saveStoryState, getUserProfile, updateUserProgress, updateUserXP, updateUserTokens } from '../lib/database'

import CodeEditor from '../components/Editor/CodeEditor'
import OutputConsole from '../components/Editor/OutputConsole'
import StoryWorld from '../components/Story/StoryWorld'
import HintsPanel from '../components/Lesson/HintsPanel'
import TutorialPanel from '../components/Lesson/TutorialPanel'
import { Play, SkipForward, Home, User, Trophy, BookOpen } from 'lucide-react'

export default function Learn() {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [profile, setProfile] = useState(null)
    const [currentLessonId, setCurrentLessonId] = useState(1)
    const [code, setCode] = useState('')
    const [output, setOutput] = useState('')
    const [error, setError] = useState('')
    const [storyState, setStoryState] = useState(null)
    const [running, setRunning] = useState(false)
    const [showHint, setShowHint] = useState(false)
    const [showConfetti, setShowConfetti] = useState(false)
    const [pyodideReady, setPyodideReady] = useState(false)
    const [showTutorial, setShowTutorial] = useState(false)
    const [tutorialCompleted, setTutorialCompleted] = useState(new Set())

    const currentLesson = getLesson(currentLessonId)

    useEffect(() => {
        initializeLearn()
    }, [])

    useEffect(() => {
        if (currentLesson) {
            setCode(currentLesson.starterCode)
            setOutput('')
            setError('')
            setShowHint(false)

            // Show tutorial if lesson has one and hasn't been completed
            if (currentLesson.tutorial && !tutorialCompleted.has(currentLessonId)) {
                setShowTutorial(true)
            }
        }
    }, [currentLessonId])

    const initializeLearn = async () => {
        // Get user
        const { data: { user: currentUser } } = await supabase.auth.getUser()
        if (!currentUser) {
            navigate('/login')
            return
        }
        setUser(currentUser)

        // Load profile
        try {
            const userProfile = await getUserProfile(currentUser.id)
            setProfile(userProfile)

            // Load story state
            const story = await loadStoryState(currentUser.id)
            if (story) {
                setStoryState(story)
                setCurrentLessonId(story.currentLesson || 1)
            }

            // Initialize Pyodide in background
            const { loadPyodide } = await import('../lib/pyodide-loader')
            await loadPyodide()
            setPyodideReady(true)
        } catch (error) {
            console.error('Initialization error:', error)
        }
    }

    const handleRunCode = async () => {
        if (!pyodideReady) {
            setError('Python is still loading... please wait')
            return
        }

        setRunning(true)
        setError('')
        setOutput('')

        try {
            // Run the code
            const result = await runPythonCode(code)

            if (result.error) {
                setError(result.error)
            } else {
                setOutput(result.output || 'Code executed successfully!')

                // Get variables for validation
                const variables = await getPythonVariables()

                // Validate lesson completion
                const isValid = currentLesson.validation(code, result.output, variables)

                if (isValid) {
                    await handleLessonComplete(result.output, variables)
                }
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setRunning(false)
        }
    }

    const handleLessonComplete = async (codeOutput, variables) => {
        setShowConfetti(true)
        setTimeout(() => setShowConfetti(false), 3000)

        try {
            // Update story
            const updatedStory = updateStoryFromLesson(
                storyState,
                currentLessonId,
                currentLesson,
                codeOutput,
                variables
            )
            setStoryState(updatedStory)
            await saveStoryState(user.id, updatedStory)

            // Award XP and tokens
            await updateUserXP(user.id, currentLesson.xpReward)
            await updateUserTokens(user.id, currentLesson.tokensReward)

            // Save progress
            await updateUserProgress(user.id, currentLessonId, code, true)

            // Show success message
            setOutput(currentLesson.successMessage + '\n\n' + codeOutput)
        } catch (error) {
            console.error('Error completing lesson:', error)
        }
    }

    const handleNextLesson = () => {
        const next = getNextLesson(currentLessonId)
        if (next) {
            setCurrentLessonId(next.id)
        }
    }

    const handleLogout = async () => {
        await supabase.auth.signOut()
        navigate('/')
    }

    const handleStartChallenge = () => {
        setShowTutorial(false)
        setTutorialCompleted(new Set([...tutorialCompleted, currentLessonId]))
    }

    const handleOpenTutorial = () => {
        if (currentLesson.tutorial) {
            setShowTutorial(true)
        }
    }

    if (!currentLesson) {
        return <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-gray-400">Loading...</div>
        </div>
    }

    return (
        <div className="h-screen bg-background flex flex-col overflow-hidden">
            {/* Top Navigation */}
            <div className="bg-background-card border-b border-white/10 px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <h1 className="text-2xl font-bold text-gradient">GetPyied</h1>
                    <div className="h-6 w-px bg-white/20"></div>
                    <div className="text-sm">
                        <div className="font-semibold">{currentLesson.title}</div>
                        <div className="text-gray-500 text-xs">
                            Lesson {currentLessonId} • Chapter {currentLesson.chapter}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    {profile && (
                        <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                                <Trophy className="w-4 h-4 text-yellow-400" />
                                <span className="font-semibold">Lvl {profile.level}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <span className="text-cyan-400">🪙</span>
                                <span>{profile.story_tokens || 0}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <span className="text-orange-400">🔥</span>
                                <span>{profile.streak_days || 0} days</span>
                            </div>
                        </div>
                    )}

                    <button
                        onClick={() => navigate('/profile')}
                        className="px-3 py-2 hover:bg-white/10 rounded transition"
                    >
                        <User className="w-5 h-5" />
                    </button>
                    <button
                        onClick={handleLogout}
                        className="px-3 py-2 text-sm hover:bg-white/10 rounded transition"
                    >
                        Logout
                    </button>
                </div>
            </div>

            {/* Main Content - 2x2 Grid */}
            <div className="flex-1 grid grid-cols-2 grid-rows-2 gap-0 overflow-hidden">
                {/* Top Left - Code Editor */}
                <div className="border-r border-b border-white/10 bg-background-lighter">
                    <CodeEditor value={code} onChange={setCode} />
                </div>

                {/* Top Right - Story World */}
                <div className="border-b border-white/10">
                    <StoryWorld storyState={storyState} />
                </div>

                {/* Bottom Left - Output Console */}
                <div className="border-r border-white/10">
                    <OutputConsole output={output} error={error} />
                </div>

                {/* Bottom Right - Hints & Missions */}
                <div>
                    <HintsPanel
                        lesson={currentLesson}
                        showHint={showHint}
                        onShowHint={() => setShowHint(true)}
                    />
                </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="bg-background-card border-t border-white/10 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleRunCode}
                        disabled={running || !pyodideReady}
                        className="btn-primary flex items-center gap-2 disabled:opacity-50"
                    >
                        <Play className="w-4 h-4" />
                        {running ? 'Running...' : pyodideReady ? 'Run Code' : 'Loading...'}
                    </button>

                    {currentLesson.tutorial && (
                        <button
                            onClick={handleOpenTutorial}
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition flex items-center gap-2"
                        >
                            <BookOpen className="w-4 h-4" />
                            Review Tutorial
                        </button>
                    )}

                    <button
                        onClick={handleNextLesson}
                        disabled={!getNextLesson(currentLessonId)}
                        className="px-4 py-2 bg-secondary hover:bg-secondary-dark rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        <SkipForward className="w-4 h-4" />
                        Next Lesson
                    </button>
                </div>

                <div className="text-sm text-gray-400">
                    {pyodideReady ? '✓ Python Ready' : '⏳ Loading Python...'}
                </div>
            </div>

            {/* Confetti Animation */}
            <AnimatePresence>
                {showConfetti && (
                    <div className="fixed inset-0 pointer-events-none z-50">
                        {[...Array(50)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute w-3 h-3 rounded-full"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: -20,
                                    backgroundColor: ['#8B5CF6', '#06B6D4', '#EC4899', '#84CC16'][Math.floor(Math.random() * 4)],
                                }}
                                initial={{ y: 0, opacity: 1, rotate: 0 }}
                                animate={{
                                    y: window.innerHeight + 100,
                                    opacity: 0,
                                    rotate: 720,
                                }}
                                transition={{
                                    duration: 2 + Math.random(),
                                    ease: 'easeIn',
                                }}
                                exit={{ opacity: 0 }}
                            />
                        ))}
                    </div>
                )}
            </AnimatePresence>

            {/* Tutorial Panel */}
            <AnimatePresence>
                {showTutorial && currentLesson.tutorial && (
                    <TutorialPanel
                        lesson={currentLesson}
                        onClose={() => setShowTutorial(false)}
                        onStartChallenge={handleStartChallenge}
                    />
                )}
            </AnimatePresence>
        </div>
    )
}
