/**
 * Story themes for GetPyied
 * Each theme provides a different narrative context for learning Python
 */

export const STORY_THEMES = {
    fantasy: {
        id: 'fantasy',
        name: 'Fantasy Quest',
        description: 'Embark on a magical adventure in a medieval realm filled with dragons, wizards, and ancient mysteries.',
        icon: '🐉',
        colors: {
            primary: '#8B5CF6',
            secondary: '#EC4899',
            accent: '#F59E0B',
        },
        starter: {
            setting: 'the mystical Kingdom of Pythoria',
            objective: 'to become the legendary Code Mage and save the realm from the Syntax Dragon',
            characterArchetypes: ['Warrior', 'Mage', 'Rogue', 'Paladin'],
        },
        elements: {
            locations: ['Enchanted Forest', 'Dragon\'s Lair', 'Ancient Library', 'Crystal Caves'],
            items: ['Magic Staff', 'Health Potion', 'Spell Book', 'Dragon Scale'],
            enemies: ['Goblin', 'Dark Wizard', 'Syntax Dragon', 'Bug Swarm'],
        },
    },

    space: {
        id: 'space',
        name: 'Space Adventure',
        description: 'Explore the cosmos as a space explorer, encountering alien civilizations and solving galactic mysteries.',
        icon: '🚀',
        colors: {
            primary: '#06B6D4',
            secondary: '#8B5CF6',
            accent: '#10B981',
        },
        starter: {
            setting: 'the starship Python-1 exploring the Andromeda galaxy',
            objective: 'to discover the lost Code Crystals and restore power to the galactic network',
            characterArchetypes: ['Captain', 'Engineer', 'Scientist', 'Pilot'],
        },
        elements: {
            locations: ['Command Bridge', 'Alien Planet', 'Space Station', 'Asteroid Field'],
            items: ['Laser Blaster', 'Shield Generator', 'Quantum Scanner', 'Code Crystal'],
            enemies: ['Space Pirate', 'Rogue AI', 'Alien Drone', 'Meteor Storm'],
        },
    },

    mystery: {
        id: 'mystery',
        name: 'Mystery Detective',
        description: 'Solve intricate cases in a noir-inspired city, using logic and code to unravel conspiracies.',
        icon: '🔍',
        colors: {
            primary: '#6366F1',
            secondary: '#F59E0B',
            accent: '#EF4444',
        },
        starter: {
            setting: 'the rain-soaked streets of Code City',
            objective: 'to solve the case of the Missing Variables and expose the truth',
            characterArchetypes: ['Detective', 'Investigator', 'Forensic Expert', 'Private Eye'],
        },
        elements: {
            locations: ['Crime Scene', 'Police HQ', 'Suspect\'s Apartment', 'Underground Club'],
            items: ['Magnifying Glass', 'Evidence File', 'Detective Badge', 'Notebook'],
            enemies: ['Mob Boss', 'Corrupt Official', 'Mysterious Hacker', 'Criminal Network'],
        },
    },

    cyberpunk: {
        id: 'cyberpunk',
        name: 'Cyberpunk',
        description: 'Hack your way through a neon-lit dystopia, fighting corporations and uncovering digital secrets.',
        icon: '💾',
        colors: {
            primary: '#EC4899',
            secondary: '#06B6D4',
            accent: '#8B5CF6',
        },
        starter: {
            setting: 'the neon streets of Neo-Python City in 2087',
            objective: 'to infiltrate the MegaCorp mainframe and free the digital world',
            characterArchetypes: ['Hacker', 'Netrunner', 'Cyberpunk', 'Tech Samurai'],
        },
        elements: {
            locations: ['Cyberspace', 'Corporate Tower', 'Underground Market', 'Data Fortress'],
            items: ['Neural Interface', 'Encryption Key', 'Firewall Breaker', 'Data Chip'],
            enemies: ['ICE Program', 'Corporate Security', 'AI Guardian', 'Virus'],
        },
    },
}

/**
 * Get theme by ID
 */
export function getTheme(themeId) {
    return STORY_THEMES[themeId] || STORY_THEMES.fantasy
}

/**
 * Get all available themes
 */
export function getAllThemes() {
    return Object.values(STORY_THEMES)
}
