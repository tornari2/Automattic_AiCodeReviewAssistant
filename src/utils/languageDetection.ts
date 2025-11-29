/**
 * Language detection patterns
 * Based on distinctive syntax, keywords, and file structure
 */

export interface LanguagePattern {
  patterns: RegExp[]
  language: string
  confidence: number
}

const languagePatterns: LanguagePattern[] = [
  // TypeScript - has type annotations, interface, type keywords
  {
    language: 'typescript',
    confidence: 0.9,
    patterns: [
      /\b(interface|type|enum)\s+\w+/,
      /:\s*(string|number|boolean|Array|Promise|void)\b/,
      /<[A-Z]\w*>/,
      /import\s+.*from\s+['"][^'"]+['"]/,
    ],
  },
  // JavaScript - function declarations, const/let, common JS patterns
  {
    language: 'javascript',
    confidence: 0.8,
    patterns: [
      /\bfunction\s+\w+\s*\(/,
      /\b(const|let|var)\s+\w+\s*=/,
      /=>\s*{?/,
      /console\.(log|error|warn)/,
      /module\.exports|exports\./,
    ],
  },
  // Python - def, import, indentation-based, no braces
  {
    language: 'python',
    confidence: 0.9,
    patterns: [
      /^\s*def\s+\w+\s*\(/m,
      /^\s*class\s+\w+/m,
      /^\s*import\s+\w+/m,
      /^\s*from\s+\w+\s+import/m,
      /print\s*\(/,
      /if\s+__name__\s*==\s*['"]__main__['"]/,
    ],
  },
  // Java - public class, package, main method
  {
    language: 'java',
    confidence: 0.9,
    patterns: [
      /^\s*public\s+class\s+\w+/m,
      /^\s*package\s+\w+;/m,
      /public\s+static\s+void\s+main/,
      /System\.(out|err)\.print/,
      /@\w+/,
    ],
  },
  // C++ - includes, namespace, cout, class with public/private
  {
    language: 'cpp',
    confidence: 0.85,
    patterns: [
      /#include\s*[<"]/,
      /using\s+namespace\s+std/,
      /std::(cout|cin|endl)/,
      /^\s*class\s+\w+\s*[:{]/m,
      /public:|private:|protected:/,
    ],
  },
  // HTML - tags, doctype
  {
    language: 'html',
    confidence: 0.95,
    patterns: [
      /<!DOCTYPE\s+html>/i,
      /<html[^>]*>/i,
      /<[a-z]+\w*[^>]*>.*<\/[a-z]+>/i,
      /<div|<span|<p|<h[1-6]|<button/i,
    ],
  },
  // CSS - selectors, properties, media queries
  {
    language: 'css',
    confidence: 0.95,
    patterns: [
      /[.#]?\w+\s*{[^}]+}/,
      /@media\s+[^{]+{/,
      /:\s*[^;]+;/,
      /margin|padding|color|background|font-/i,
    ],
  },
  // JSON - key-value pairs, arrays, objects
  {
    language: 'json',
    confidence: 0.9,
    patterns: [
      /^\s*"[^"]+"\s*:\s*["[{]/m,
      /^\s*\{/m,
      /^\s*\[/m,
      /^\s*\}\s*$/m,
    ],
  },
]

/**
 * Detect programming language from code snippet
 * @param code - The code snippet to analyze
 * @returns Detected language or 'plaintext' if uncertain
 */
export function detectLanguage(code: string): {
  language: string
  confidence: number
} {
  if (!code || code.trim().length === 0) {
    return { language: 'plaintext', confidence: 0 }
  }

  const scores: Record<string, number> = {}

  // Check each pattern
  for (const pattern of languagePatterns) {
    let matchCount = 0
    for (const regex of pattern.patterns) {
      if (regex.test(code)) {
        matchCount++
      }
    }

    // Calculate score based on matches and confidence
    if (matchCount > 0) {
      const score = (matchCount / pattern.patterns.length) * pattern.confidence
      scores[pattern.language] = (scores[pattern.language] || 0) + score
    }
  }

  // Find the language with the highest score
  let bestLanguage = 'plaintext'
  let bestScore = 0.3 // Minimum threshold

  for (const [language, score] of Object.entries(scores)) {
    if (score > bestScore) {
      bestScore = score
      bestLanguage = language
    }
  }

  return {
    language: bestLanguage,
    confidence: bestScore,
  }
}

/**
 * Get list of supported languages
 */
export function getSupportedLanguages(): string[] {
  return languagePatterns.map((p) => p.language).sort()
}

