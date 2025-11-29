# System Patterns

> **Status**: Architecture Defined
> **Last Updated**: 2025-01-27

## System Architecture

### High-Level Overview

The application is a client-side React application with no backend. It uses:
- **Monaco Editor** for code editing and syntax highlighting
- **Zustand** for state management (threads, code, selections)
- **OpenAI API** called directly from frontend
- **ShadCN UI** for accessible components
- **Tailwind CSS** for styling

See `ARCHITECTURE.md` for detailed diagrams.

### Key Components

1. **CodeEditor Component**
   - Purpose: Wraps Monaco Editor, handles code input and display
   - Location: `src/components/CodeEditor.tsx`
   - Dependencies: `@monaco-editor/react`, Zustand store

2. **ThreadPanel Component**
   - Purpose: Displays individual thread conversation UI
   - Location: `src/components/ThreadPanel.tsx`
   - Dependencies: Zustand store, Markdown renderer

3. **ThreadList Component**
   - Purpose: Sidebar showing all active threads
   - Location: `src/components/ThreadList.tsx`
   - Dependencies: Zustand store

4. **ThreadIndicator Component**
   - Purpose: Visual markers in editor gutter showing thread locations
   - Location: `src/components/ThreadIndicator.tsx`
   - Dependencies: Monaco Editor decorations API, Zustand store

5. **Language Detection Service**
   - Purpose: Auto-detect programming language from code patterns
   - Location: `src/utils/languageDetection.ts`
   - Dependencies: None (custom implementation)

6. **Context Extraction Service**
   - Purpose: Extract relevant code context for AI prompts
   - Location: `src/services/contextExtraction.ts`
   - Dependencies: Code parser for function/class boundaries

7. **Thread Anchoring Service**
   - Purpose: Re-anchor threads when code is edited
   - Location: `src/services/threadAnchoring.ts`
   - Dependencies: Zustand store

8. **OpenAI API Service**
   - Purpose: Handle AI API calls and responses
   - Location: `src/services/openai.ts`
   - Dependencies: `openai` npm package

## Key Technical Decisions

### Decision 1: Content-Based Thread Anchoring (Option B)
- **Context**: Threads need to persist when code is edited
- **Decision**: Store anchor text with each thread, search for it on code changes
- **Rationale**: More robust than line numbers, simpler than AST-based anchoring
- **Alternatives Considered**: 
  - Line number tracking (too brittle)
  - AST-based anchoring (too complex for MVP)
- **Trade-offs**: 
  - Gained: Threads follow code when it moves
  - Lost: Some complexity in re-anchoring logic
  - Edge case: Orphaned threads if code is deleted

### Decision 2: Zustand for State Management
- **Context**: Need simple, performant state management for threads
- **Decision**: Use Zustand instead of Redux or Context API
- **Rationale**: Minimal boilerplate, TypeScript-friendly, perfect for thread Map structure
- **Alternatives Considered**:
  - Redux (too much boilerplate for this scope)
  - React Context (more boilerplate, potential performance issues)
- **Trade-offs**:
  - Gained: Simple API, good performance, easy TypeScript integration
  - Lost: Less ecosystem than Redux (not needed here)

### Decision 3: Monaco Editor
- **Context**: Need code editor with syntax highlighting
- **Decision**: Use Monaco Editor (VS Code's editor)
- **Rationale**: Industry standard, excellent syntax highlighting, built-in selection API
- **Alternatives Considered**:
  - CodeMirror 6 (lighter but steeper learning curve)
  - Simple textarea (not enough features)
- **Trade-offs**:
  - Gained: Professional editor, 100+ languages, extensible
  - Lost: Larger bundle size (acceptable for this use case)

### Decision 4: Context Window Strategy
- **Context**: Need to balance AI context with token limits
- **Decision**: Full file if <1000 lines, otherwise ±100 lines + function/class scope
- **Rationale**: Provides enough context without hitting token limits
- **Alternatives Considered**:
  - Always full file (hits limits on large files)
  - Fixed window size (loses important context)
- **Trade-offs**:
  - Gained: Smart context management
  - Lost: Some complexity in context extraction logic

### Decision 5: ShadCN UI + Tailwind
- **Context**: Need polished, accessible UI components quickly
- **Decision**: Use ShadCN UI (built on Tailwind) for components
- **Rationale**: Pre-built accessible components, still customizable with Tailwind
- **Alternatives Considered**:
  - Tailwind alone (more work to build components)
  - Material UI (heavier, less customizable)
- **Trade-offs**:
  - Gained: Fast development, accessibility, customization
  - Lost: Slightly larger bundle (acceptable)

## Design Patterns in Use

### Pattern 1: Service Layer Pattern
- **Where Used**: `src/services/` directory
- **Purpose**: Separate business logic (AI calls, context extraction, thread anchoring) from UI
- **Example**: `openai.ts`, `contextExtraction.ts`, `threadAnchoring.ts`

### Pattern 2: Custom Hooks Pattern
- **Where Used**: React components
- **Purpose**: Encapsulate logic that uses Zustand store
- **Example**: `useThreads()`, `useCodeEditor()`, `useSelection()`

### Pattern 3: Map-Based State
- **Where Used**: Zustand store for threads
- **Purpose**: O(1) lookup for threads by ID
- **Example**: `threads: Map<string, CommentThread>`

### Pattern 4: Content-Based Anchoring
- **Where Used**: Thread persistence system
- **Purpose**: Threads track code content, not just positions
- **Example**: Store `anchorText` with thread, search for it on code changes

## Component Relationships

```
App.tsx
    ├── CodeEditor.tsx
    │   ├── ThreadIndicator.tsx (gutter markers)
    │   └── SelectionHandler (selection logic)
    ├── ThreadList.tsx (sidebar)
    │   └── ThreadPanel.tsx (individual threads)
    │       ├── CommentInput.tsx
    │       └── MarkdownView.tsx
    └── LanguageSelector.tsx
```

## Data Flow

1. **User Input Flow**:
   - User types in editor → Monaco Editor → Zustand store (code state)
   - User selects code → Selection handler → Zustand store (selection state)

2. **Thread Creation Flow**:
   - User clicks "Ask AI" → Create thread with anchor text → Zustand store
   - Extract context → Send to OpenAI → Receive response → Add to thread → Zustand store

3. **Code Edit Flow**:
   - User edits code → Monaco Editor → Zustand store (code state)
   - Code change triggers re-anchoring → Thread anchoring service → Update thread positions → Zustand store

4. **Thread Display Flow**:
   - Zustand store → ThreadList → ThreadPanel → MarkdownView (render AI responses)

## State Management

**Zustand Store Structure**:
```typescript
interface AppState {
  // Code state
  code: string;
  language: string;
  lineCount: number;
  
  // Thread state
  threads: Map<string, CommentThread>;
  activeThreadId: string | null;
  
  // Selection state
  selectedRange: { startLine: number; endLine: number } | null;
  
  // Actions
  setCode: (code: string) => void;
  setLanguage: (language: string) => void;
  createThread: (range: Range, anchorText: string) => string;
  addComment: (threadId: string, comment: Comment) => void;
  reanchorThreads: () => void;
  // ... more actions
}
```

**Thread Structure**:
```typescript
interface CommentThread {
  id: string;
  startLine: number;
  endLine: number;
  anchorText: string;  // For re-anchoring
  language: string;
  comments: Comment[];
  isResolved: boolean;
  isOrphaned: boolean;
}
```

---

**Note**: This file documents the "how" from a technical architecture perspective. Update when architectural decisions change or new patterns emerge.
