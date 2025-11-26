import { supabase } from './supabase'

/**
 * Get user profile
 */
export async function getUserProfile(userId) {
    const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single()

    if (error) throw error
    return data
}

/**
 * Update user progress for a lesson
 */
export async function updateUserProgress(userId, lessonId, code, completed = true) {
    const { data, error } = await supabase
        .from('user_progress')
        .upsert({
            user_id: userId,
            lesson_id: lessonId,
            code_snapshot: code,
            completed: completed,
            completed_at: completed ? new Date().toISOString() : null,
        })
        .select()

    if (error) throw error
    return data
}

/**
 * Save user's story state
 */
export async function saveStoryState(userId, storyState) {
    const { data, error } = await supabase
        .from('user_stories')
        .upsert({
            user_id: userId,
            story_state: storyState,
            updated_at: new Date().toISOString(),
        })
        .select()

    if (error) throw error
    return data
}

/**
 * Load user's story state
 */
export async function loadStoryState(userId) {
    const { data, error } = await supabase
        .from('user_stories')
        .select('story_state')
        .eq('user_id', userId)
        .single()

    if (error && error.code !== 'PGRST116') throw error // PGRST116 = no rows
    return data?.story_state || null
}

/**
 * Award a badge to user
 */
export async function awardBadge(userId, badgeType) {
    // Check if user already has this badge
    const { data: existing } = await supabase
        .from('user_badges')
        .select('id')
        .eq('user_id', userId)
        .eq('badge_type', badgeType)
        .single()

    if (existing) return existing // Already has badge

    const { data, error } = await supabase
        .from('user_badges')
        .insert({
            user_id: userId,
            badge_type: badgeType,
            earned_at: new Date().toISOString(),
        })
        .select()

    if (error) throw error
    return data
}

/**
 * Update user streak
 */
export async function updateStreak(userId) {
    const profile = await getUserProfile(userId)
    const today = new Date().toISOString().split('T')[0]
    const lastActive = profile.last_active_date

    let streakDays = profile.streak_days || 0

    if (lastActive) {
        const lastDate = new Date(lastActive)
        const todayDate = new Date(today)
        const diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24))

        if (diffDays === 1) {
            // Consecutive day
            streakDays += 1
        } else if (diffDays > 1) {
            // Streak broken
            streakDays = 1
        }
        // If diffDays === 0, same day, don't change streak
    } else {
        // First time
        streakDays = 1
    }

    const { data, error } = await supabase
        .from('user_profiles')
        .update({
            streak_days: streakDays,
            last_active_date: today,
        })
        .eq('id', userId)
        .select()

    if (error) throw error
    return data
}

/**
 * Get user's completed lessons
 */
export async function getCompletedLessons(userId) {
    const { data, error } = await supabase
        .from('user_progress')
        .select('lesson_id')
        .eq('user_id', userId)
        .eq('completed', true)

    if (error) throw error
    return data.map(item => item.lesson_id)
}

/**
 * Get user's badges
 */
export async function getUserBadges(userId) {
    const { data, error } = await supabase
        .from('user_badges')
        .select('*')
        .eq('user_id', userId)
        .order('earned_at', { ascending: false })

    if (error) throw error
    return data
}

/**
 * Update user tokens
 */
export async function updateUserTokens(userId, tokensToAdd) {
    const profile = await getUserProfile(userId)
    const newTokens = (profile.story_tokens || 0) + tokensToAdd

    const { data, error } = await supabase
        .from('user_profiles')
        .update({ story_tokens: newTokens })
        .eq('id', userId)
        .select()

    if (error) throw error
    return data
}

/**
 * Update user XP and level
 */
export async function updateUserXP(userId, xpToAdd) {
    const profile = await getUserProfile(userId)
    const newXP = (profile.xp || 0) + xpToAdd

    // Calculate level (every 100 XP = 1 level)
    const newLevel = Math.floor(newXP / 100) + 1

    const { data, error } = await supabase
        .from('user_profiles')
        .update({
            xp: newXP,
            level: newLevel
        })
        .eq('id', userId)
        .select()

    if (error) throw error
    return { ...data[0], leveledUp: newLevel > profile.level }
}
