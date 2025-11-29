export interface Comment {
  id: string
  role: 'user' | 'assistant'
  content: string // Markdown format
  timestamp: number
}

export interface CommentThread {
  id: string
  startLine: number
  endLine: number
  anchorText: string // Code content for re-anchoring
  language: string
  comments: Comment[]
  isResolved: boolean
  isOrphaned: boolean // True if anchor text not found after edit
}

export interface AppState {
  code: string
  language: string
  lineCount: number
  threads: Map<string, CommentThread>
  activeThreadId: string | null
  selectedRange: { startLine: number; endLine: number } | null
}

