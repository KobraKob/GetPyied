import React, { useState, useEffect } from 'react'
import Editor from '@monaco-editor/react'

export default function CodeEditor({ value, onChange, language = 'python' }) {
    const [editorInstance, setEditorInstance] = useState(null)

    const handleEditorDidMount = (editor, monaco) => {
        setEditorInstance(editor)

        // Custom theme
        monaco.editor.defineTheme('getpyied-dark', {
            base: 'vs-dark',
            inherit: true,
            rules: [
                { token: 'keyword', foreground: '8B5CF6', fontStyle: 'bold' },
                { token: 'string', foreground: '06B6D4' },
                { token: 'number', foreground: 'EC4899' },
                { token: 'comment', foreground: '6B7280', fontStyle: 'italic' },
            ],
            colors: {
                'editor.background': '#1E293B',
                'editor.foreground': '#E2E8F0',
                'editorCursor.foreground': '#8B5CF6',
                'editor.lineHighlightBackground': '#334155',
                'editorLineNumber.foreground': '#64748B',
                'editor.selectionBackground': '#8B5CF640',
            },
        })

        monaco.editor.setTheme('getpyied-dark')
    }

    return (
        <div className="h-full relative">
            <div className="absolute top-0 left-0 right-0 bg-background-lighter px-4 py-2 flex items-center justify-between border-b border-white/10">
                <span className="text-sm font-mono text-gray-400">✨ Code Editor</span>
                <span className="text-xs text-gray-500">Python 3</span>
            </div>

            <div className="pt-10 h-full">
                <Editor
                    height="100%"
                    language={language}
                    value={value}
                    onChange={onChange}
                    onMount={handleEditorDidMount}
                    options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        lineNumbers: 'on',
                        roundedSelection: true,
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        tabSize: 4,
                        fontFamily: 'Fira Code, monospace',
                        fontLigatures: true,
                        cursorBlinking: 'smooth',
                        cursorSmoothCaretAnimation: 'on',
                        smoothScrolling: true,
                        padding: { top: 16, bottom: 16 },
                    }}
                />
            </div>
        </div>
    )
}
