import React from 'react'
import { Terminal } from 'lucide-react'

export default function OutputConsole({ output, error }) {
    return (
        <div className="h-full bg-background-lighter flex flex-col">
            <div className="px-4 py-2 bg-background border-b border-white/10 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-success" />
                <span className="text-sm font-mono text-gray-400">Output Console</span>
            </div>

            <div className="flex-1 p-4 font-mono text-sm overflow-y-auto custom-scrollbar">
                {error ? (
                    <div className="text-red-400">
                        <div className="flex items-start gap-2 mb-2">
                            <span className="text-2xl">🐛</span>
                            <div>
                                <div className="font-bold mb-1">Oops! There's a bug in your code:</div>
                                <div className="bg-red-500/20 p-3 rounded border border-red-500/50">
                                    {error}
                                </div>
                                <div className="mt-2 text-gray-400 text-xs">
                                    💡 Check your syntax and try again!
                                </div>
                            </div>
                        </div>
                    </div>
                ) : output ? (
                    <div className="text-success">
                        <div className="text-gray-500 mb-1">&gt;_</div>
                        <pre className="whitespace-pre-wrap">{output}</pre>
                    </div>
                ) : (
                    <div className="text-gray-500 italic">
                        Run your code to see output here...
                    </div>
                )}
            </div>
        </div>
    )
}
