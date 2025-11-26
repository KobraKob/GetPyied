import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, BookOpen, Code, Lightbulb, Play, CheckCircle } from 'lucide-react'
import { runPythonCode } from '../../lib/pyodide-loader'
import CodeEditor from '../Editor/CodeEditor'

export default function TutorialPanel({ lesson, onClose, onStartChallenge }) {
    const [activeTab, setActiveTab] = useState('learn')
    const [practiceCode, setPracticeCode] = useState('')
    const [practiceOutput, setPracticeOutput] = useState('')
    const [practiceError, setPracticeError] = useState('')
    const [running, setRunning] = useState(false)
    const [viewedExamples, setViewedExamples] = useState(new Set())

    if (!lesson.tutorial) {
        return null
    }

    const { explanation, examples, tryIt, keyPoints } = lesson.tutorial

    const handleRunPractice = async () => {
        setRunning(true)
        setPracticeError('')
        setPracticeOutput('')

        try {
            const result = await runPythonCode(practiceCode)
            if (result.error) {
                setPracticeError(result.error)
            } else {
                setPracticeOutput(result.output || 'Code executed successfully!')
            }
        } catch (err) {
            setPracticeError(err.message)
        } finally {
            setRunning(false)
        }
    }

    const handleExampleClick = (index, code) => {
        setPracticeCode(code)
        setViewedExamples(new Set([...viewedExamples, index]))
        setActiveTab('practice')
    }

    const progress = examples.length > 0 ? (viewedExamples.size / examples.length) * 100 : 0

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-card max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col"
            >
                {/* Header */}
                <div className="p-6 border-b border-white/10">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <BookOpen className="w-6 h-6 text-primary" />
                            <div>
                                <h2 className="text-2xl font-bold text-gradient">Tutorial: {lesson.title}</h2>
                                <p className="text-sm text-gray-400">Learn before you code</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white/10 rounded-lg transition"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-primary to-secondary"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>
                        <span className="text-sm text-gray-400">{viewedExamples.size}/{examples.length} examples</span>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-white/10">
                    <button
                        onClick={() => setActiveTab('learn')}
                        className={`flex-1 px-6 py-3 flex items-center justify-center gap-2 transition ${activeTab === 'learn'
                                ? 'bg-primary/20 text-primary border-b-2 border-primary'
                                : 'text-gray-400 hover:bg-white/5'
                            }`}
                    >
                        <BookOpen className="w-4 h-4" />
                        Learn
                    </button>
                    <button
                        onClick={() => setActiveTab('practice')}
                        className={`flex-1 px-6 py-3 flex items-center justify-center gap-2 transition ${activeTab === 'practice'
                                ? 'bg-secondary/20 text-secondary border-b-2 border-secondary'
                                : 'text-gray-400 hover:bg-white/5'
                            }`}
                    >
                        <Code className="w-4 h-4" />
                        Practice
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    <AnimatePresence mode="wait">
                        {activeTab === 'learn' ? (
                            <motion.div
                                key="learn"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="space-y-6"
                            >
                                {/* Explanation */}
                                <div>
                                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                                        <Lightbulb className="w-5 h-5 text-yellow-400" />
                                        Concept
                                    </h3>
                                    <p className="text-gray-300 whitespace-pre-line leading-relaxed">
                                        {explanation}
                                    </p>
                                </div>

                                {/* Examples */}
                                <div>
                                    <h3 className="text-xl font-semibold mb-3">Examples</h3>
                                    <div className="space-y-3">
                                        {examples.map((example, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                                className="glass-card p-4 hover:bg-white/5 transition cursor-pointer group"
                                                onClick={() => handleExampleClick(index, example.code)}
                                            >
                                                <div className="flex items-start justify-between gap-3">
                                                    <div className="flex-1">
                                                        <p className="text-sm text-gray-400 mb-2">{example.description}</p>
                                                        <pre className="bg-background-lighter p-3 rounded-lg overflow-x-auto">
                                                            <code className="text-sm font-mono text-cyan-300">{example.code}</code>
                                                        </pre>
                                                    </div>
                                                    {viewedExamples.has(index) ? (
                                                        <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                                                    ) : (
                                                        <Play className="w-5 h-5 text-gray-500 group-hover:text-primary transition flex-shrink-0" />
                                                    )}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Key Points */}
                                <div>
                                    <h3 className="text-xl font-semibold mb-3">Key Points</h3>
                                    <ul className="space-y-2">
                                        {keyPoints.map((point, index) => (
                                            <motion.li
                                                key={index}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                                className="flex items-start gap-3"
                                            >
                                                <span className="text-primary text-xl">•</span>
                                                <span className="text-gray-300">{point}</span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="practice"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-4"
                            >
                                <div className="glass-card p-4">
                                    <p className="text-gray-300 mb-4">
                                        <strong className="text-secondary">Try it yourself:</strong> {tryIt}
                                    </p>
                                </div>

                                {/* Practice Editor */}
                                <div className="h-64 border border-white/10 rounded-lg overflow-hidden">
                                    <CodeEditor value={practiceCode} onChange={setPracticeCode} />
                                </div>

                                {/* Run Button */}
                                <button
                                    onClick={handleRunPractice}
                                    disabled={running || !practiceCode.trim()}
                                    className="btn-primary w-full disabled:opacity-50"
                                >
                                    {running ? 'Running...' : 'Run Practice Code'}
                                </button>

                                {/* Output */}
                                {(practiceOutput || practiceError) && (
                                    <div className="glass-card p-4">
                                        {practiceError ? (
                                            <div className="text-red-400">
                                                <strong>Error:</strong> {practiceError}
                                            </div>
                                        ) : (
                                            <div className="text-green-400">
                                                <strong>Output:</strong>
                                                <pre className="mt-2 text-gray-300">{practiceOutput}</pre>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-white/10 flex items-center justify-between">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-gray-400 hover:text-white transition"
                    >
                        Skip Tutorial
                    </button>
                    <button
                        onClick={onStartChallenge}
                        className="btn-primary flex items-center gap-2"
                    >
                        Start Challenge
                        <CheckCircle className="w-4 h-4" />
                    </button>
                </div>
            </motion.div>
        </motion.div>
    )
}
