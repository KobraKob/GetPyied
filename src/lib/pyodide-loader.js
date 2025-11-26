let pyodideInstance = null
let loadingPromise = null

/**
 * Load Pyodide (WebAssembly Python runtime)
 * Uses singleton pattern to load only once
 */
export async function loadPyodide() {
    if (pyodideInstance) {
        return pyodideInstance
    }

    if (loadingPromise) {
        return loadingPromise
    }

    loadingPromise = (async () => {
        try {
            // Load from CDN
            const pyodide = await window.loadPyodide({
                indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
            })

            pyodideInstance = pyodide
            return pyodide
        } catch (error) {
            console.error('Failed to load Pyodide:', error)
            loadingPromise = null
            throw error
        }
    })()

    return loadingPromise
}

/**
 * Execute Python code in Pyodide
 * Returns { output, error, result }
 */
export async function runPythonCode(code) {
    try {
        const pyodide = await loadPyodide()

        // Capture stdout
        let output = ''
        pyodide.setStdout({
            batched: (text) => {
                output += text + '\n'
            },
        })

        // Run the code
        const result = await pyodide.runPythonAsync(code)

        return {
            output: output.trim(),
            error: null,
            result: result,
        }
    } catch (error) {
        return {
            output: '',
            error: error.message,
            result: null,
        }
    }
}

/**
 * Extract variables from Python namespace
 */
export async function getPythonVariables() {
    try {
        const pyodide = await loadPyodide()
        const globals = pyodide.globals.toJs()

        // Filter out built-in variables
        const userVars = {}
        for (const [key, value] of globals) {
            if (!key.startsWith('_') && typeof value !== 'function') {
                userVars[key] = value
            }
        }

        return userVars
    } catch (error) {
        console.error('Failed to get variables:', error)
        return {}
    }
}

/**
 * Check if Pyodide is loaded
 */
export function isPyodideLoaded() {
    return pyodideInstance !== null
}
