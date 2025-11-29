/**
 * Context extraction service
 * Extracts relevant code context for AI prompts based on file size and selection
 */

export interface ExtractionOptions {
  code: string
  startLine: number
  endLine: number
  language: string
  maxContextLines?: number
}

export interface ExtractedContext {
  selectedCode: string
  contextCode: string
  fullFile: boolean
  contextLines: {
    start: number
    end: number
  }
}

const MAX_FULL_FILE_LINES = 1000
const DEFAULT_CONTEXT_RANGE = 100

/**
 * Extract code context for AI prompts
 * Strategy:
 * - Full file if < 1000 lines
 * - Otherwise: ±100 lines around selection + function/class scope
 */
export function extractContext(options: ExtractionOptions): ExtractedContext {
  const {
    code,
    startLine,
    endLine,
    language,
    maxContextLines = DEFAULT_CONTEXT_RANGE,
  } = options

  const lines = code.split('\n')
  const totalLines = lines.length

  // Extract selected code
  const selectedCode = lines.slice(startLine - 1, endLine).join('\n')

  // If file is small enough, use full file as context
  if (totalLines <= MAX_FULL_FILE_LINES) {
    return {
      selectedCode,
      contextCode: code,
      fullFile: true,
      contextLines: {
        start: 1,
        end: totalLines,
      },
    }
  }

  // For larger files, extract context around selection
  const contextStart = Math.max(1, startLine - maxContextLines)
  const contextEnd = Math.min(totalLines, endLine + maxContextLines)

  // Try to expand to include function/class scope
  const expandedContext = expandToScope(
    lines,
    contextStart - 1,
    contextEnd - 1,
    language
  )

  const contextCode = lines.slice(expandedContext.start, expandedContext.end).join('\n')

  return {
    selectedCode,
    contextCode,
    fullFile: false,
    contextLines: {
      start: expandedContext.start + 1, // Convert to 1-based
      end: expandedContext.end, // Already 1-based
    },
  }
}

/**
 * Expand context to include function/class scope
 */
function expandToScope(
  lines: string[],
  startIndex: number,
  endIndex: number,
  language: string
): { start: number; end: number } {
  let expandedStart = startIndex
  let expandedEnd = endIndex

  // Find function/class start before selection
  for (let i = startIndex - 1; i >= 0; i--) {
    const line = lines[i].trim()
    
    // Check for function/class/interface declarations
    if (
      isScopeStart(line, language) ||
      (i === 0) // Include start of file
    ) {
      expandedStart = i
      break
    }
  }

  // Find function/class end after selection
  let braceCount = 0
  let foundStartBrace = false
  
  for (let i = startIndex; i < lines.length; i++) {
    const line = lines[i]
    
    // Count braces to find matching end
    for (const char of line) {
      if (char === '{') {
        braceCount++
        foundStartBrace = true
      } else if (char === '}') {
        braceCount--
        if (foundStartBrace && braceCount === 0) {
          expandedEnd = Math.min(endIndex + 20, i + 1) // Include some lines after
          return { start: expandedStart, end: expandedEnd }
        }
      }
    }
  }

  // If no matching brace found, use original range with small expansion
  return {
    start: expandedStart,
    end: Math.min(endIndex + 10, lines.length),
  }
}

/**
 * Check if a line indicates the start of a scope (function, class, etc.)
 */
function isScopeStart(line: string, _language: string): boolean {
  const trimmed = line.trim()
  
  // Common patterns across languages
  const patterns = [
    /^\s*(function|const|let|var)\s+\w+\s*[=(]/,
    /^\s*(public|private|protected)?\s*(static)?\s*(async)?\s*(function|class|interface|enum)\s+\w+/,
    /^\s*class\s+\w+/,
    /^\s*def\s+\w+\s*\(/,
    /^\s*interface\s+\w+/,
    /^\s*type\s+\w+/,
    /^\s*export\s+(function|class|const|interface)/,
  ]
  
  for (const pattern of patterns) {
    if (pattern.test(trimmed)) {
      return true
    }
  }
  
  return false
}

/**
 * Get line numbers for a code snippet
 */
export function getLineNumbers(code: string, startLine: number): string {
  const lines = code.split('\n')
  const endLine = startLine + lines.length - 1
  
  if (startLine === endLine) {
    return `Line ${startLine}`
  }
  
  return `Lines ${startLine}-${endLine}`
}

