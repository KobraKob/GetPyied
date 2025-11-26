import { getTheme } from '../data/storyThemes'

/**
 * Initialize a new story based on theme and character name
 */
export function initializeStory(themeId, characterName) {
    const theme = getTheme(themeId)

    return {
        theme: themeId,
        characterName: characterName || 'Hero',
        currentChapter: 1,
        currentLesson: 1,
        narrative: [
            `Welcome to ${theme.starter.setting}.`,
            `You are ${characterName}, a brave adventurer. Your mission: ${theme.starter.objective}.`,
            `Your journey begins now...`
        ],
        stats: {
            health: 100,
            strength: 10,
            intelligence: 10,
            gold: 0,
        },
        inventory: [],
        variables: {},
        choices: [],
        unlockedLocations: [theme.elements.locations[0]],
        currentLocation: theme.elements.locations[0],
    }
}

/**
 * Update story based on lesson completion and code output
 */
export function updateStoryFromLesson(storyState, lessonId, lesson, codeOutput, userVariables) {
    const theme = getTheme(storyState.theme)
    const newState = { ...storyState }
    const newNarrative = []

    // Lesson-specific story updates
    switch (lessonId) {
        case 1: // print() - Name your character
            if (storyState.characterName) {
                newNarrative.push(`"${storyState.characterName}..." The name echoes through ${theme.starter.setting}.`)
                newNarrative.push(`The ancient tome glows as it recognizes you. Your adventure truly begins!`)
            }
            break

        case 2: // Variables - Set character attributes
            if (userVariables.strength) {
                newState.stats.strength = parseInt(userVariables.strength) || 10
                newNarrative.push(`You feel your strength growing. Strength: ${newState.stats.strength}`)
            }
            if (userVariables.intelligence) {
                newState.stats.intelligence = parseInt(userVariables.intelligence) || 10
                newNarrative.push(`Your mind sharpens. Intelligence: ${newState.stats.intelligence}`)
            }
            break

        case 3: // Input - Make choices
            newNarrative.push(`You approach a crossroads. Your choice will shape your destiny.`)
            if (codeOutput) {
                newState.choices.push(codeOutput)
                newNarrative.push(`You chose: "${codeOutput}". The path reveals itself...`)
            }
            break

        case 4: // Math operations - Calculate damage/health
            newNarrative.push(`A ${theme.elements.enemies[0]} appears!`)
            if (codeOutput) {
                const damage = parseInt(codeOutput) || 10
                newNarrative.push(`You strike! Dealing ${damage} damage!`)
                newState.stats.gold += 10
                newNarrative.push(`Victory! You earned 10 gold.`)
            }
            break

        case 5: // String manipulation - Describe your world
            if (codeOutput) {
                newNarrative.push(codeOutput)
                newState.unlockedLocations.push(theme.elements.locations[1])
                newNarrative.push(`A new location has been revealed: ${theme.elements.locations[1]}`)
            }
            break

        case 6: // If/else - Story branches
            newNarrative.push(`You stand before two paths. Your code will determine which you take.`)
            if (codeOutput) {
                newNarrative.push(codeOutput)
                newState.currentLocation = theme.elements.locations[Math.floor(Math.random() * 2) + 1]
            }
            break

        case 7: // Elif - Multiple paths
            newNarrative.push(`Three doors appear before you. Each leads to a different fate.`)
            if (codeOutput) {
                newNarrative.push(`Your decision leads you ${codeOutput}`)
            }
            break

        case 8: // Comparison operators - Check inventory/health
            newNarrative.push(`You check your status...`)
            if (codeOutput.includes('healthy')) {
                newNarrative.push(`You're in good condition to continue.`)
            }
            break

        case 11: // While loops - Battle system
            newNarrative.push(`A fierce ${theme.elements.enemies[1]} challenges you to battle!`)
            if (codeOutput) {
                newNarrative.push(`After an intense fight, the enemy falls!`)
                newState.stats.gold += 25
                newState.inventory.push(theme.elements.items[3])
                newNarrative.push(`You looted: ${theme.elements.items[3]}`)
            }
            break

        case 12: // For loops - Explore locations
            newNarrative.push(`You embark on a grand exploration of the realm.`)
            theme.elements.locations.forEach(loc => {
                if (!newState.unlockedLocations.includes(loc)) {
                    newState.unlockedLocations.push(loc)
                }
            })
            newNarrative.push(`All locations are now accessible!`)
            break

        case 16: // Functions - Reusable abilities
            newNarrative.push(`You've learned a powerful new ability!`)
            newState.inventory.push(theme.elements.items[0])
            newNarrative.push(`Acquired: ${theme.elements.items[0]}`)
            break

        case 19: // Lists - Inventory system
            newNarrative.push(`Your inventory system has been upgraded!`)
            newState.inventory.push(...theme.elements.items.slice(0, 3))
            break

        case 20: // Dictionaries - Character stats
            newNarrative.push(`🎉 Congratulations! You've mastered the basics of Python!`)
            newNarrative.push(`Your character is now complete with all stats and abilities.`)
            newNarrative.push(`The final chapter of your adventure awaits...`)
            newState.currentChapter = 5
            break

        default:
            newNarrative.push(`You continue your journey, growing stronger with each lesson.`)
    }

    // Add new narrative to story
    if (newNarrative.length > 0) {
        newState.narrative = [...newState.narrative, ...newNarrative]
    }

    // Update lesson progress
    newState.currentLesson = Math.max(newState.currentLesson, lessonId + 1)

    // Update chapter based on lesson
    if (lessonId >= 16) newState.currentChapter = 4
    else if (lessonId >= 11) newState.currentChapter = 3
    else if (lessonId >= 6) newState.currentChapter = 2

    return newState
}

/**
 * Add a story element (item, location, etc.)
 */
export function addStoryElement(storyState, elementType, element) {
    const newState = { ...storyState }

    switch (elementType) {
        case 'item':
            newState.inventory.push(element)
            break
        case 'location':
            if (!newState.unlockedLocations.includes(element)) {
                newState.unlockedLocations.push(element)
            }
            break
        case 'narrative':
            newState.narrative.push(element)
            break
    }

    return newState
}

/**
 * Get current story summary for display
 */
export function getStorySummary(storyState) {
    const theme = getTheme(storyState.theme)

    return {
        character: storyState.characterName,
        chapter: storyState.currentChapter,
        lesson: storyState.currentLesson,
        location: storyState.currentLocation,
        theme: theme.name,
        stats: storyState.stats,
        inventory: storyState.inventory,
        recentNarrative: storyState.narrative.slice(-5), // Last 5 entries
    }
}
