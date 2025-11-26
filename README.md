# GetPyied - Code Your Story

GetPyied is an interactive Python learning platform where users build their own text-adventure game while learning Python fundamentals. Every lesson unlocks a new chapter of THEIR story.

## Features

- **Narrative Coding Engine**: Your code directly influences the story. Name characters, fight battles, and explore worlds using Python.
- **Gamified Learning**: Earn XP, badges, and story tokens. Maintain daily streaks.
- **Real Python in Browser**: Powered by Pyodide (WebAssembly), running actual Python code securely in your browser.
- **Interactive Story**: 4 unique themes (Fantasy, Space, Mystery, Cyberpunk) with rich storytelling.
- **20-Lesson Curriculum**: Covers variables, conditionals, loops, functions, lists, and dictionaries.

## Tech Stack

- **Frontend**: React + Vite
- **Styling**: Tailwind CSS + Framer Motion
- **Editor**: Monaco Editor (VS Code)
- **Runtime**: Pyodide (Python Wasm)
- **Backend**: Supabase (Auth, Database, Realtime)

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   Ensure you have the `.env` file with Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_project_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## Project Structure

- `/src/components`: UI components (Editor, Story, Lesson, etc.)
- `/src/data`: Static data (Lessons, Story Themes)
- `/src/lib`: Core logic (Story Engine, Pyodide Loader, Database)
- `/src/pages`: Main application pages

## License

MIT
