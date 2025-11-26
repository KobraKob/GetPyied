/**
 * Complete lesson curriculum for GetPyied
 * 20 lessons across 4 chapters teaching Python fundamentals through storytelling
 */

export const LESSONS = [
    // ===== CHAPTER 1: THE AWAKENING (Basics) =====
    {
        id: 1,
        chapter: 1,
        title: 'The First Words',
        level: 1,
        xpReward: 50,
        tokensReward: 10,
        mission: `Your adventure begins! Every hero needs a name. Use print() to introduce yourself to this world.`,
        concept: `**print()** displays text on the screen. Put your text in quotes: print("Hello")`,
        starterCode: `# Welcome to your story!\n# Type your name below\n\nprint("I am ______")`,
        hints: [
            'Replace the blank with your name',
            'Make sure to keep the quotes around the text',
            'Try: print("I am Alex")',
        ],
        validation: (code, output, variables) => {
            return code.includes('print(') && output.length > 0
        },
        successMessage: 'Perfect! Your name echoes through the realm!',
        tutorial: {
            explanation: `The **print()** function is your first tool for communicating with the world. It displays text on the screen, allowing you to show messages, results, and information to users.

Think of print() as your character's voice - it's how they speak to the world around them!`,
            examples: [
                {
                    code: `print("Hello, World!")`,
                    description: "Display a simple message"
                },
                {
                    code: `print("I am a brave adventurer")`,
                    description: "Introduce your character"
                },
                {
                    code: `print("The journey begins!")`,
                    description: "Set the scene for your story"
                }
            ],
            tryIt: `Try using print() to introduce yourself! Type your name and a message about who you are.`,
            keyPoints: [
                "print() displays text on the screen",
                "Text must be inside quotes: \"like this\"",
                "You can print any message you want",
                "This is how your character speaks!"
            ]
        },
    },

    {
        id: 2,
        chapter: 1,
        title: 'The Power Within',
        level: 1,
        xpReward: 50,
        tokensReward: 10,
        mission: `Every hero has strengths. Create variables to define your character's attributes.`,
        concept: `**Variables** store information. Create one like: name = "Alex" or strength = 100`,
        starterCode: `# Define your character's stats\n\nstrength = 10\nintelligence = 10\n\nprint("Strength:", strength)\nprint("Intelligence:", intelligence)`,
        hints: [
            'Change the numbers to make your character unique',
            'Variables can be any number you choose',
            'Try strength = 25 for a warrior build',
        ],
        validation: (code, output, variables) => {
            return variables.strength !== undefined && variables.intelligence !== undefined
        },
        successMessage: 'Your character stats have been set! You grow stronger!',
        tutorial: {
            explanation: `**Variables** are like labeled containers that store information. They let you save data and use it later in your code.

Think of variables as your character's attributes - strength, intelligence, health. Each variable has a name and a value!`,
            examples: [
                {
                    code: `name = "Alex"`,
                    description: "Store text in a variable"
                },
                {
                    code: `health = 100`,
                    description: "Store a number"
                },
                {
                    code: `print(name)\nprint(health)`,
                    description: "Use variables in your code"
                }
            ],
            tryIt: `Create variables for your character! Try making variables for name, age, or favorite color.`,
            keyPoints: [
                "Variables store information",
                "Use = to assign values",
                "Variable names should be descriptive",
                "You can store text (in quotes) or numbers"
            ]
        },
    },

    {
        id: 3,
        chapter: 1,
        title: 'The Crossroads',
        level: 2,
        xpReward: 50,
        tokensReward: 10,
        mission: `You reach a crossroads. Use input() to make a choice that will shape your journey.`,
        concept: `**input()** lets users type responses. Store it: choice = input("Question?")`,
        starterCode: `# Make your choice\n\nchoice = input("Which path do you take? (left/right): ")\nprint("You chose:", choice)`,
        hints: [
            'Run the code and type your choice',
            'The input() function waits for you to type and press Enter',
            'Your choice will be stored in the variable',
        ],
        validation: (code, output, variables) => {
            return code.includes('input(') && variables.choice !== undefined
        },
        successMessage: 'Your choice has been recorded! The path opens before you!',
        tutorial: {
            explanation: `The **input()** function lets your program ask questions and get responses from users. It pauses the program and waits for the user to type something.

This is how you make your story interactive - letting players make choices!`,
            examples: [
                {
                    code: `name = input("What is your name? ")`,
                    description: "Ask for user's name"
                },
                {
                    code: `choice = input("Go left or right? ")`,
                    description: "Get a choice from the player"
                },
                {
                    code: `print("You chose:", choice)`,
                    description: "Show what they chose"
                }
            ],
            tryIt: `Try asking a question! Use input() to ask the player something about their character.`,
            keyPoints: [
                "input() asks the user for information",
                "The program waits for them to type and press Enter",
                "Store the response in a variable",
                "The text in quotes is the question shown to the user"
            ]
        },
    },

    {
        id: 4,
        chapter: 1,
        title: 'The First Battle',
        level: 2,
        xpReward: 50,
        tokensReward: 10,
        mission: `An enemy appears! Calculate damage using math operations to defeat it.`,
        concept: `**Math operators**: + (add), - (subtract), * (multiply), / (divide)`,
        starterCode: `# Calculate battle damage\n\nattack_power = 20\nenemy_defense = 5\n\ndamage = attack_power - enemy_defense\nprint("You deal", damage, "damage!")`,
        hints: [
            'Try increasing attack_power to deal more damage',
            'Use multiplication (*) for critical hits!',
            'Example: damage = attack_power * 2 - enemy_defense',
        ],
        validation: (code, output, variables) => {
            return variables.damage !== undefined && output.includes('damage')
        },
        successMessage: 'Victory! The enemy falls! You earned gold!',
        tutorial: {
            explanation: `**Math operators** let you perform calculations in Python. You can add, subtract, multiply, and divide numbers to create dynamic game mechanics.

Use math to calculate damage, health, gold, and more in your adventure!`,
            examples: [
                {
                    code: `damage = 20 + 5`,
                    description: "Addition: 25 total damage"
                },
                {
                    code: `health = 100 - 30`,
                    description: "Subtraction: 70 health remaining"
                },
                {
                    code: `critical = 15 * 2`,
                    description: "Multiplication: 30 critical damage"
                },
                {
                    code: `gold_each = 100 / 4`,
                    description: "Division: 25 gold per person"
                }
            ],
            tryIt: `Calculate battle damage! Try different combinations of attack power and enemy defense.`,
            keyPoints: [
                "+ adds numbers together",
                "- subtracts numbers",
                "* multiplies numbers",
                "/ divides numbers"
            ]
        },
    },

    {
        id: 5,
        chapter: 1,
        title: 'Describing the World',
        level: 3,
        xpReward: 50,
        tokensReward: 10,
        mission: `Paint a picture of your surroundings using string manipulation.`,
        concept: `**Strings** can be combined using +. Try: "Hello " + "World"`,
        starterCode: `# Describe what you see\n\nlocation = "forest"\nadjective = "dark"\n\ndescription = "You enter a " + adjective + " " + location\nprint(description)`,
        hints: [
            'Change the adjective to describe your unique world',
            'Try: adjective = "mysterious"',
            'You can add more parts to the description',
        ],
        validation: (code, output, variables) => {
            return variables.description !== undefined && code.includes('+')
        },
        successMessage: 'Beautiful! A new location has been revealed!',
        tutorial: {
            explanation: `**String concatenation** means combining text together. In Python, you can use the + operator to join multiple pieces of text into one.

This is perfect for building dynamic descriptions and dialogue in your story!`,
            examples: [
                {
                    code: `greeting = "Hello, " + "World!"`,
                    description: "Combine two text strings"
                },
                {
                    code: `name = "Alex"\nmessage = "Welcome, " + name`,
                    description: "Add a variable to text"
                },
                {
                    code: `place = "dark " + "forest"\nprint("You enter a " + place)`,
                    description: "Build a complete sentence"
                }
            ],
            tryIt: `Create your own description! Combine adjectives and nouns to describe a location.`,
            keyPoints: [
                "Use + to combine text strings",
                "Text must be in quotes",
                "You can combine variables and text",
                "Great for building dynamic messages"
            ]
        },
    },

    // ===== CHAPTER 2: THE CHOICES (Control Flow) =====
    {
        id: 6,
        chapter: 2,
        title: 'The Fork in the Road',
        level: 3,
        xpReward: 75,
        tokensReward: 15,
        mission: `Your story can now branch! Use if/else to create different outcomes.`,
        concept: `**if/else** makes decisions. if condition: do this, else: do that`,
        starterCode: `# Choose your path\n\nhealth = 80\n\nif health > 50:\n    print("You feel strong enough to fight!")\nelse:\n    print("You should rest first.")`,
        hints: [
            'Change the health value to see different outcomes',
            'The colon : and indentation are important!',
            'Try: if health < 30: for low health',
        ],
        validation: (code, output, variables) => {
            return code.includes('if ') && code.includes('else')
        },
        successMessage: 'Your story now has branches! Multiple paths await!',
    },

    {
        id: 7,
        chapter: 2,
        title: 'Three Doors',
        level: 4,
        xpReward: 75,
        tokensReward: 15,
        mission: `You face three doors. Use elif to handle multiple choices.`,
        concept: `**elif** means "else if". Chain multiple conditions together!`,
        starterCode: `# Choose a door\n\ndoor = 2\n\nif door == 1:\n    print("You find treasure!")\nelif door == 2:\n    print("You encounter a friendly merchant!")\nelse:\n    print("You find a secret passage!")`,
        hints: [
            'Change door = 1, 2, or 3 to see different outcomes',
            'Use == to check if values are equal',
            'Add more elif statements for more choices',
        ],
        validation: (code, output, variables) => {
            return code.includes('elif')
        },
        successMessage: 'Multiple paths mastered! Your story grows richer!',
    },

    {
        id: 8,
        chapter: 2,
        title: 'Reading the Signs',
        level: 4,
        xpReward: 75,
        tokensReward: 15,
        mission: `Check your inventory and health using comparison operators.`,
        concept: `**Comparisons**: > (greater), < (less), >= (at least), <= (at most), == (equal)`,
        starterCode: `# Check your status\n\nhealth = 100\ngold = 50\n\nif health >= 90:\n    print("You are in excellent condition!")\n\nif gold > 30:\n    print("You have enough gold to buy supplies!")`,
        hints: [
            'Try different comparison operators',
            'Combine checks: if health > 50 and gold > 20:',
            'Use != for "not equal"',
        ],
        validation: (code, output, variables) => {
            return code.includes('>') || code.includes('<') || code.includes('>=') || code.includes('<=')
        },
        successMessage: 'You can now read the world around you!',
    },

    {
        id: 9,
        chapter: 2,
        title: 'Complex Decisions',
        level: 5,
        xpReward: 75,
        tokensReward: 15,
        mission: `Make complex decisions using boolean logic (and, or, not).`,
        concept: `**Boolean logic**: and (both true), or (either true), not (opposite)`,
        starterCode: `# Make a complex decision\n\nhas_key = True\nhas_sword = True\n\nif has_key and has_sword:\n    print("You can enter the castle!")\nelif has_key or has_sword:\n    print("You need both items!")\nelse:\n    print("You must find the key and sword!")`,
        hints: [
            'Change True to False to test different scenarios',
            'Try: if health > 50 and has_potion:',
            'Use not to reverse: if not has_key:',
        ],
        validation: (code, output, variables) => {
            return code.includes('and') || code.includes('or') || code.includes('not')
        },
        successMessage: 'Complex logic mastered! Your decisions grow sophisticated!',
    },

    {
        id: 10,
        chapter: 2,
        title: 'Nested Destinies',
        level: 5,
        xpReward: 100,
        tokensReward: 20,
        mission: `Create deeply branching storylines with nested if statements.`,
        concept: `**Nested if**: Put if statements inside other if statements for complex branching`,
        starterCode: `# Complex story branch\n\nclass_type = "mage"\nlevel = 5\n\nif class_type == "mage":\n    if level >= 5:\n        print("You unlock the Fireball spell!")\n    else:\n        print("Train more to unlock spells!")\nelse:\n    print("This path is for mages only!")`,
        hints: [
            'Indentation shows nesting levels',
            'Each nested if can have its own else',
            'Try changing class_type and level',
        ],
        validation: (code, output, variables) => {
            const lines = code.split('\n')
            const hasNested = lines.some(line => line.startsWith('    if') || line.startsWith('\tif'))
            return hasNested
        },
        successMessage: 'Chapter 2 complete! Your story has infinite possibilities!',
    },

    // ===== CHAPTER 3: THE JOURNEY (Loops) =====
    {
        id: 11,
        chapter: 3,
        title: 'The Battle Loop',
        level: 6,
        xpReward: 100,
        tokensReward: 20,
        mission: `Fight an enemy repeatedly using a while loop until it's defeated!`,
        concept: `**while loop** repeats as long as a condition is true`,
        starterCode: `# Battle an enemy\n\nenemy_health = 30\n\nwhile enemy_health > 0:\n    enemy_health -= 10\n    print("You attack! Enemy health:", enemy_health)\n\nprint("Victory!")`,
        hints: [
            '-= means subtract and update',
            'The loop stops when enemy_health reaches 0',
            'Be careful to avoid infinite loops!',
        ],
        validation: (code, output, variables) => {
            return code.includes('while ')
        },
        successMessage: 'Battle won! You looted rare items!',
    },

    {
        id: 12,
        chapter: 3,
        title: 'The Grand Tour',
        level: 6,
        xpReward: 100,
        tokensReward: 20,
        mission: `Explore multiple locations using a for loop.`,
        concept: `**for loop** repeats for each item in a list`,
        starterCode: `# Explore the realm\n\nlocations = ["Forest", "Cave", "Mountain", "Castle"]\n\nfor place in locations:\n    print("You arrive at the", place)`,
        hints: [
            'Add more locations to the list',
            'The variable "place" holds each location',
            'Try: locations = ["Beach", "Desert", "Volcano"]',
        ],
        validation: (code, output, variables) => {
            return code.includes('for ') && code.includes(' in ')
        },
        successMessage: 'All locations unlocked! The realm is yours to explore!',
    },

    {
        id: 13,
        chapter: 3,
        title: 'Summoning Items',
        level: 7,
        xpReward: 100,
        tokensReward: 20,
        mission: `Generate multiple items using range() in a loop.`,
        concept: `**range()** creates a sequence of numbers. range(5) gives 0,1,2,3,4`,
        starterCode: `# Generate potions\n\nfor i in range(5):\n    print("Potion", i + 1, "created!")`,
        hints: [
            'range(5) loops 5 times',
            'range(1, 6) gives 1,2,3,4,5',
            'range(0, 10, 2) gives 0,2,4,6,8 (steps of 2)',
        ],
        validation: (code, output, variables) => {
            return code.includes('range(')
        },
        successMessage: 'Item generation mastered! Your inventory overflows!',
    },

    {
        id: 14,
        chapter: 3,
        title: 'Escape and Skip',
        level: 7,
        xpReward: 100,
        tokensReward: 20,
        mission: `Use break to escape battles and continue to skip encounters.`,
        concept: `**break** exits a loop early. **continue** skips to the next iteration`,
        starterCode: `# Smart combat\n\nfor round in range(10):\n    if round == 5:\n        print("Enemy fled!")\n        break\n    print("Round", round + 1)`,
        hints: [
            'break exits the loop completely',
            'continue skips the rest and goes to next loop',
            'Try: if round == 2: continue',
        ],
        validation: (code, output, variables) => {
            return code.includes('break') || code.includes('continue')
        },
        successMessage: 'Tactical mastery achieved! You control the flow of battle!',
    },

    {
        id: 15,
        chapter: 3,
        title: 'The Gauntlet',
        level: 8,
        xpReward: 125,
        tokensReward: 25,
        mission: `Combine loops and conditions for advanced game mechanics!`,
        concept: `Loops + if statements create smart, adaptive gameplay`,
        starterCode: `# Advanced combat system\n\nenemies = ["Goblin", "Orc", "Troll"]\n\nfor enemy in enemies:\n    if enemy == "Troll":\n        print("BOSS FIGHT:", enemy, "- Take cover!")\n    else:\n        print("Battle:", enemy)`,
        hints: [
            'Add health checks inside the loop',
            'Try: if enemy == "Orc": damage = 20',
            'Combine while and for loops for complexity',
        ],
        validation: (code, output, variables) => {
            return (code.includes('for ') || code.includes('while ')) && code.includes('if ')
        },
        successMessage: 'Chapter 3 complete! You are a master of repetition!',
    },

    // ===== CHAPTER 4: THE POWER (Functions & Data) =====
    {
        id: 16,
        chapter: 4,
        title: 'Learning Magic Spells',
        level: 8,
        xpReward: 125,
        tokensReward: 25,
        mission: `Create reusable abilities using functions!`,
        concept: `**Functions** are reusable code blocks. Define with def function_name():`,
        starterCode: `# Create a spell\n\ndef cast_fireball():\n    print("🔥 Fireball launches!")\n    print("Enemy takes 50 damage!")\n\ncast_fireball()\ncast_fireball()`,
        hints: [
            'def creates a function',
            'Call it by writing its name with ()',
            'Functions can be called multiple times',
        ],
        validation: (code, output, variables) => {
            return code.includes('def ')
        },
        successMessage: 'Spell learned! A powerful ability is now yours!',
    },

    {
        id: 17,
        chapter: 4,
        title: 'Customizable Powers',
        level: 9,
        xpReward: 125,
        tokensReward: 25,
        mission: `Make your abilities customizable using parameters!`,
        concept: `**Parameters** make functions flexible. def attack(damage): uses damage inside`,
        starterCode: `# Customizable attack\n\ndef attack(enemy, damage):\n    print("You strike", enemy, "for", damage, "damage!")\n\nattack("Goblin", 30)\nattack("Dragon", 100)`,
        hints: [
            'Parameters go inside the ()',
            'Use them like variables inside the function',
            'Try adding more parameters: def attack(enemy, damage, weapon):',
        ],
        validation: (code, output, variables) => {
            const defMatch = code.match(/def\s+\w+\s*\([^)]+\)/)
            return defMatch !== null
        },
        successMessage: 'Adaptive abilities unlocked! Your powers are limitless!',
    },

    {
        id: 18,
        chapter: 4,
        title: 'The Return',
        level: 9,
        xpReward: 125,
        tokensReward: 25,
        mission: `Functions can calculate and return values!`,
        concept: `**return** sends a value back. result = calculate_damage(50) stores the result`,
        starterCode: `# Calculate outcomes\n\ndef calculate_damage(base_attack, multiplier):\n    total = base_attack * multiplier\n    return total\n\nfinal_damage = calculate_damage(20, 2)\nprint("Total damage:", final_damage)`,
        hints: [
            'return sends the value out of the function',
            'Store returned values in variables',
            'Try: critical_hit = calculate_damage(50, 3)',
        ],
        validation: (code, output, variables) => {
            return code.includes('return ')
        },
        successMessage: 'The power of calculation is yours!',
    },

    {
        id: 19,
        chapter: 4,
        title: 'The Inventory',
        level: 10,
        xpReward: 150,
        tokensReward: 30,
        mission: `Manage your items using a list - a collection of values!`,
        concept: `**Lists** store multiple items. inventory = ["Sword", "Shield", "Potion"]`,
        starterCode: `# Manage your inventory\n\ninventory = ["Sword", "Potion", "Key"]\n\nprint("Your items:", inventory)\ninventory.append("Shield")\nprint("After finding shield:", inventory)\nprint("First item:", inventory[0])`,
        hints: [
            'append() adds to the end of a list',
            'Access items with [0], [1], [2]...',
            'Try: inventory.remove("Potion")',
        ],
        validation: (code, output, variables) => {
            return variables.inventory && Array.isArray(variables.inventory.toJs ? variables.inventory.toJs() : variables.inventory)
        },
        successMessage: 'Inventory system complete! Manage unlimited items!',
    },

    {
        id: 20,
        chapter: 4,
        title: 'The Complete Hero',
        level: 10,
        xpReward: 200,
        tokensReward: 50,
        mission: `Store complex character data using dictionaries - the ultimate data structure!`,
        concept: `**Dictionaries** store key-value pairs. hero = {"name": "Alex", "level": 10}`,
        starterCode: `# Complete character sheet\n\nhero = {\n    "name": "Brave Adventurer",\n    "level": 10,\n    "health": 100,\n    "mana": 50,\n    "class": "Mage"\n}\n\nprint("Hero:", hero["name"])\nprint("Level:", hero["level"])\nprint("Class:", hero["class"])\nprint("\\n🎉 YOUR GAME IS COMPLETE! 🎉")`,
        hints: [
            'Access values with dictionary["key"]',
            'Change values: hero["health"] = 150',
            'Add new keys: hero["gold"] = 999',
        ],
        validation: (code, output, variables) => {
            return code.includes('{') && code.includes(':') && code.includes('"}')
        },
        successMessage: '🎉 CONGRATULATIONS! You\'ve completed GetPyied and built your own game!',
    },
]

/**
 * Get lesson by ID
 */
export function getLesson(lessonId) {
    return LESSONS.find(lesson => lesson.id === lessonId)
}

/**
 * Get lessons by chapter
 */
export function getLessonsByChapter(chapterId) {
    return LESSONS.filter(lesson => lesson.chapter === chapterId)
}

/**
 * Get next lesson
 */
export function getNextLesson(currentLessonId) {
    const currentIndex = LESSONS.findIndex(l => l.id === currentLessonId)
    if (currentIndex >= 0 && currentIndex < LESSONS.length - 1) {
        return LESSONS[currentIndex + 1]
    }
    return null
}

/**
 * Chapter information
 */
export const CHAPTERS = [
    {
        id: 1,
        title: 'The Awakening',
        subtitle: 'Master the Basics',
        description: 'Learn fundamental Python concepts: print, variables, input, math, and strings',
        lessons: [1, 2, 3, 4, 5],
    },
    {
        id: 2,
        title: 'The Choices',
        subtitle: 'Control Your Destiny',
        description: 'Master decision-making with if/else statements and boolean logic',
        lessons: [6, 7, 8, 9, 10],
    },
    {
        id: 3,
        title: 'The Journey',
        subtitle: 'Embrace Repetition',
        description: 'Control flow with while loops, for loops, range, break, and continue',
        lessons: [11, 12, 13, 14, 15],
    },
    {
        id: 4,
        title: 'The Power',
        subtitle: 'Ultimate Mastery',
        description: 'Advanced concepts: functions, parameters, return values, lists, and dictionaries',
        lessons: [16, 17, 18, 19, 20],
    },
]

/**
 * Get chapter info
 */
export function getChapter(chapterId) {
    return CHAPTERS.find(ch => ch.id === chapterId)
}
