/**
 * Thread anchoring utilities
 * Re-anchors threads when code is edited
 */

import { CommentThread } from '../types'

/**
 * Re-anchor threads after code changes
 * Searches for anchor text in the new code and updates line numbers
 */
export function reanchorThreads(
  threads: Map<string, CommentThread>,
  newCode: string
): Map<string, CommentThread> {
  const lines = newCode.split('\n')
  const updatedThreads = new Map<string, CommentThread>()

  for (const [threadId, thread] of threads.entries()) {
    const anchorText = thread.anchorText.trim()
    
    if (!anchorText) {
      // No anchor text, mark as orphaned
      updatedThreads.set(threadId, { ...thread, isOrphaned: true })
      continue
    }

    // Search for anchor text in the code
    const found = findAnchorText(lines, anchorText, thread.startLine)

    if (found) {
      // Found the anchor text, update line numbers
      updatedThreads.set(threadId, {
        ...thread,
        startLine: found.startLine,
        endLine: found.endLine,
        isOrphaned: false,
      })
    } else {
      // Anchor text not found, mark as orphaned
      updatedThreads.set(threadId, { ...thread, isOrphaned: true })
    }
  }

  return updatedThreads
}

/**
 * Find anchor text in code lines
 * Returns line numbers if found, null otherwise
 */
function findAnchorText(
  lines: string[],
  anchorText: string,
  originalStartLine: number
): { startLine: number; endLine: number } | null {
  const anchorLines = anchorText.split('\n')
  const anchorFirstLine = anchorLines[0].trim()

  // Search around the original location first (within ±50 lines)
  const searchStart = Math.max(0, originalStartLine - 50)
  const searchEnd = Math.min(lines.length, originalStartLine + 50)

  for (let i = searchStart; i < searchEnd; i++) {
    if (lines[i].trim() === anchorFirstLine) {
      // Found potential match, check if full anchor matches
      if (matchesAnchor(lines, i, anchorLines)) {
        const endLine = i + anchorLines.length
        return {
          startLine: i + 1, // Convert to 1-based
          endLine,
        }
      }
    }
  }

  // If not found near original location, search entire file
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim() === anchorFirstLine) {
      if (matchesAnchor(lines, i, anchorLines)) {
        const endLine = i + anchorLines.length
        return {
          startLine: i + 1,
          endLine,
        }
      }
    }
  }

  return null
}

/**
 * Check if lines match the anchor text
 */
function matchesAnchor(lines: string[], startIndex: number, anchorLines: string[]): boolean {
  if (startIndex + anchorLines.length > lines.length) {
    return false
  }

  for (let i = 0; i < anchorLines.length; i++) {
    const line = lines[startIndex + i].trim()
    const anchorLine = anchorLines[i].trim()
    
    // Allow some flexibility (whitespace differences)
    if (line !== anchorLine && line.replace(/\s+/g, ' ') !== anchorLine.replace(/\s+/g, ' ')) {
      return false
    }
  }

  return true
}

