import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'

// Components (will be created)
import Landing from './pages/Landing'
import Onboarding from './pages/Onboarding'
import Learn from './pages/Learn'
import Profile from './pages/Profile'
import Login from './components/Auth/Login'
import Signup from './components/Auth/Signup'

function App() {
    const [session, setSession] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Get session on mount
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session)
            setLoading(false)
        })

        // Listen for auth changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session)
        })

        return () => subscription.unsubscribe()
    }, [])

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent"></div>
                    <p className="mt-4 text-gray-400">Loading GetPyied...</p>
                </div>
            </div>
        )
    }

    return (
        <Router>
            <Routes>
                <Route path="/" element={session ? <Navigate to="/onboarding" /> : <Landing />} />
                <Route path="/login" element={session ? <Navigate to="/onboarding" /> : <Login />} />
                <Route path="/signup" element={session ? <Navigate to="/onboarding" /> : <Signup />} />
                <Route
                    path="/onboarding"
                    element={session ? <Onboarding /> : <Navigate to="/login" />}
                />
                <Route
                    path="/learn"
                    element={session ? <Learn /> : <Navigate to="/login" />}
                />
                <Route
                    path="/profile"
                    element={session ? <Profile /> : <Navigate to="/login" />}
                />
            </Routes>
        </Router>
    )
}

export default App
