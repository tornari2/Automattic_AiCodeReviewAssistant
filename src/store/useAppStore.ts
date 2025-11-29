import { create } from 'zustand'
import { CommentThread, AppState } from '../types'

interface AppStore extends AppState {
  // Actions
  setCode: (code: string) => void
  setLanguage: (language: string) => void
  setLineCount: (count: number) => void
  setSelectedRange: (range: { startLine: number; endLine: number } | null) => void
  setActiveThreadId: (threadId: string | null) => void
  
  // Thread actions
  createThread: (startLine: number, endLine: number, anchorText: string, language: string) => string
  addCommentToThread: (threadId: string, role: 'user' | 'assistant', content: string) => void
  updateThread: (threadId: string, updates: Partial<CommentThread>) => void
  deleteThread: (threadId: string) => void
  resolveThread: (threadId: string) => void
  getThreadsForLine: (lineNumber: number) => CommentThread[]
}

export const useAppStore = create<AppStore>((set, get) => ({
  // Initial state
  code: `function example() {
  console.log("Hello, World!")
  return true
}`,
  language: 'typescript',
  lineCount: 3,
  threads: new Map(),
  activeThreadId: null,
  selectedRange: null,

  // Basic setters
  setCode: (code) => {
    const lineCount = code.split('\n').length
    set({ code, lineCount })
  },
  
  setLanguage: (language) => set({ language }),
  
  setLineCount: (lineCount) => set({ lineCount }),
  
  setSelectedRange: (selectedRange) => set({ selectedRange }),
  
  setActiveThreadId: (activeThreadId) => set({ activeThreadId }),

  // Thread actions
  createThread: (startLine, endLine, anchorText, language) => {
    const threadId = `thread-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const thread: CommentThread = {
      id: threadId,
      startLine,
      endLine,
      anchorText,
      language,
      comments: [],
      isResolved: false,
      isOrphaned: false,
    }
    
    set((state) => {
      const newThreads = new Map(state.threads)
      newThreads.set(threadId, thread)
      return { threads: newThreads, activeThreadId: threadId }
    })
    
    return threadId
  },

  addCommentToThread: (threadId, role, content) => {
    set((state) => {
      const thread = state.threads.get(threadId)
      if (!thread) return state

      const comment = {
        id: `comment-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        role,
        content,
        timestamp: Date.now(),
      }

      const updatedThread = {
        ...thread,
        comments: [...thread.comments, comment],
      }

      const newThreads = new Map(state.threads)
      newThreads.set(threadId, updatedThread)
      return { threads: newThreads }
    })
  },

  updateThread: (threadId, updates) => {
    set((state) => {
      const thread = state.threads.get(threadId)
      if (!thread) return state

      const updatedThread = { ...thread, ...updates }
      const newThreads = new Map(state.threads)
      newThreads.set(threadId, updatedThread)
      return { threads: newThreads }
    })
  },

  deleteThread: (threadId) => {
    set((state) => {
      const newThreads = new Map(state.threads)
      newThreads.delete(threadId)
      const activeThreadId = state.activeThreadId === threadId ? null : state.activeThreadId
      return { threads: newThreads, activeThreadId }
    })
  },

  resolveThread: (threadId) => {
    get().updateThread(threadId, { isResolved: true })
  },

  getThreadsForLine: (lineNumber) => {
    const { threads } = get()
    return Array.from(threads.values()).filter(
      (thread) => lineNumber >= thread.startLine && lineNumber <= thread.endLine
    )
  },
}))

