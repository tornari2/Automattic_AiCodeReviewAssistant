# AI-Powered Code Review Assistant - PRD

## Overview

Build a standalone AI assistant that provides intelligent, contextual code review feedback. Engineers often need quick feedback on specific sections of code, but traditional code review can be slow and generic AI chat interfaces lack precision. This challenge is to create a focused, block-level code review experience.

## The Challenge

Create a web application where users can:
- Paste or write code in an editor
- Select specific lines or blocks of code
- Request AI feedback on that exact selection
- Receive contextual suggestions, improvements, or explanations
- Iterate on the conversation within the context of that code block

Think of it as "inline comments meet AI assistant" - the AI should understand the surrounding code context, not just the selected portion.

## Core Requirements

### 1. Code Editor Interface
- Users can input and view code with syntax highlighting
- Support for multiple programming languages
- Clean, developer-focused UI

### 2. Selection-Based Interaction
- Users can highlight specific code sections (line ranges)
- Visual feedback when code is selected
- Ability to create multiple independent selections/threads

### 3. Contextual AI Responses
- AI receives sufficient context (surrounding code, language, file type) to give meaningful feedback
- Context strategy:
  - Full file if <1000 lines
  - Otherwise: ±100 lines around selection + function/class scope containing the selection
- AI responses formatted as Markdown with code blocks

### 4. Inline Conversation Threads
- Comments and AI responses visually tied to specific code sections
- Threads anchored to code content (not just line numbers) - see Technical Specifications
- Visual indicators in editor gutter showing where threads exist

### 5. Multiple Conversation Threads
- Support multiple independent discussions about different parts of the same code file
- Threads can overlap (user can create Thread A on lines 5-10 and Thread B on lines 8-15)
- Each thread maintains its own conversation history
- Visual management of all active threads

### 6. Language Detection
- Auto-detect programming language from code patterns
- Handle edge cases where multiple languages exist in the same file (e.g., JSX with embedded CSS, Python with SQL strings)
- Fallback to manual language selection if auto-detection is uncertain
- Syntax highlighting matches detected/selected language

## Technical Specifications

### Thread Persistence Strategy (Option B: Content-Based Anchoring)

Threads must persist intelligently when code is edited:

**Implementation Approach:**
- Each thread stores:
  - Original line range (startLine, endLine)
  - Anchor text (the actual code content at time of creation)
  - Thread ID and conversation history
- When code changes:
  1. Attempt to locate the anchor text in the updated code
  2. If found: Update thread's line numbers to new location
  3. If not found: Mark thread as "orphaned" with visual indicator
  4. Allow users to manually delete orphaned threads
- Visual feedback:
  - Show warning indicator if thread's code block was deleted
  - Highlight threads that have shifted position after edits

**State Management:**
- Use Zustand for thread state management
- Thread structure:
  ```typescript
  interface CommentThread {
    id: string;
    startLine: number;
    endLine: number;
    anchorText: string;  // Code content for re-anchoring
    language: string;
    comments: Array<{
      id: string;
      role: 'user' | 'assistant';
      content: string;  // Markdown format
      timestamp: number;
    }>;
    isResolved: boolean;
    isOrphaned: boolean;  // True if anchor text not found after edit
  }
  ```

### AI Integration

**Provider:** OpenAI API

**Prompt Structure:**
- Include detected language in prompt
- Provide full context (per context window strategy above)
- Request responses in Markdown format with code blocks
- Ensure AI uses same language in code examples as input code

**Response Format:**
- Markdown with proper code block formatting
- Code suggestions should use appropriate language tags in markdown (e.g., ```javascript, ```python)
- Render markdown in thread UI with syntax highlighting for code blocks

### Context Window Management

**Strategy:**
- If file < 1000 lines: Send entire file as context
- If file ≥ 1000 lines:
  - Send ±100 lines around selection
  - Include full function/class scope containing the selection
  - Include file-level imports/declarations if applicable

**Implementation Notes:**
- Parse code to identify function/class boundaries
- Handle edge cases: global scope, nested functions, multiple classes
- Display context usage indicator to user (optional: show token count)

## Technical Constraints

- Standalone application: No external services or credentials required from evaluators
- Language agnostic: Should work with multiple programming languages
- Web application (not desktop)
- Use OpenAI API (with ability to swap providers if needed)
- Tech Stack: React + TypeScript + Monaco Editor + Zustand + ShadCN UI + Tailwind CSS
- No persistence required: All state is ephemeral (users can re-highlight and ask again)

## User Experience Flow

### Example Flow:
1. User pastes a Python function into the editor
2. Language auto-detects as "python" (or user selects manually)
3. User highlights lines 5-8 (a complex list comprehension)
4. User clicks "Ask AI" or similar action
5. Thread panel opens inline or in sidebar
6. User types: "Is there a clearer way to write this?"
7. AI receives:
   - Full function context
   - Selected code block
   - Language information
   - User question
8. AI responds with Markdown-formatted explanation and suggested alternative
9. User can follow up with more questions in same thread
10. User highlights a different section (lines 15-20) and starts a new independent thread
11. Both threads visible and independently manageable

### Edge Cases to Handle:
- Very long files (>1000 lines): Context window strategy applies
- Multiple languages in file: Use primary detected language, AI handles embedded languages contextually
- Overlapping thread selections: Allow, but show visual indicator
- Code edits during active threads: Re-anchor threads using content-based approach
- Orphaned threads: Visual indicator + option to delete
- Empty selections: Prevent thread creation
- Single-line selections: Allow (common for asking about specific variables/functions)

## What We're Evaluating

### Technical Execution
- Code quality and organization
- State management for multiple comment threads (content-based anchoring)
- UI/UX decisions for a developer-focused tool
- API integration approach
- Language detection accuracy
- Thread re-anchoring reliability

### Product Thinking
- How the interaction feels natural
- Context provided to the AI for better responses
- Edge case handling (very long files, multiple languages, nested selections, overlapping threads)
- Visual design for thread management

### Scaling Considerations
- How this would work with real codebases
- What would need to change for team collaboration (out of scope for MVP, but think about it)
- Security and privacy considerations (API key handling, code privacy)

## Expected Deliverables

### 1. Working Application
A functional prototype demonstrating:
- Code editor with syntax highlighting
- Language auto-detection
- Selection-based thread creation
- Multiple independent threads
- Content-based thread persistence on code edits
- AI integration with contextual responses
- Markdown-formatted AI responses with code highlighting

### 2. Brief Documentation (README)
- How to run it
- Key architectural decisions (especially thread persistence strategy)
- What you'd do differently with more time
- How you used AI tools (if applicable)
- Trade-offs made
- Known limitations (e.g., language detection accuracy, orphaned thread handling)

### 3. Code
- Clear structure and readable code
- Comments where decisions aren't obvious
- TypeScript types for all thread/state structures
- Git commits showing progression

## Suggested Approach

### Phase 1 (1-1.5 hours): Core UI
- Monaco Editor setup with React
- Language detection implementation
- Basic selection functionality
- Thread thread UI structure (ShadCN components)
- Tailwind styling foundation

### Phase 2 (1-5-2 hours): AI Integration
- OpenAI API integration
- Context extraction logic (full file vs. ±100 lines + scope)
- Prompt engineering with language context
- Markdown rendering for AI responses
- Basic single-thread conversation

### Phase 3 (2-2.5 hours): Multiple Threads & Persistence
- Zustand store setup for thread management
- Multiple independent threads
- Content-based anchoring system
- Thread re-anchoring on code edits
- Orphaned thread detection and handling
- Visual indicators for thread locations

### Phase 4 (0.5-1 hour): Polish & Documentation
- Edge case handling
- UI polish (thread indicators, hover states, etc.)
- README documentation
- Test key workflows
- Code cleanup and comments

## Bonus Ideas (If You Have Time)
- Suggested actions: AI can propose code changes, not just feedback
- Diff view: Show before/after when AI suggests changes
- Conversation history: See past threads even after editing code
- Export feedback: Generate a summary report of all AI suggestions
- Keyboard shortcuts: `Cmd+K` on selection to open AI prompt
- Thread collapsing: Collapse resolved threads to reduce clutter

## Using AI Tools

We encourage you to use AI tools (ChatGPT, Claude, Copilot, etc.) to help build this. Please document:
- What you used AI for
- How you verified or adapted its suggestions
- What worked well and what didn't

## Context: Why This Matters

Block comments are coming to WordPress Core 6.9 this year. This represents a significant shift in how editorial teams collaborate on content. By integrating AI directly into this workflow, we can create a more natural collaborative experience than traditional separate chat interfaces. Your prototype will help us understand what's possible and what editorial teams actually need.

**Note:** While this project is inspired by WordPress block comments, this is a standalone code review tool for software developers. WordPress integration is not required for this MVP.

## Evaluation Criteria

### Must Have:
- Working code selection and comment interface
- Language auto-detection (with manual fallback)
- AI integration that provides contextual responses
- Multiple independent comment threads
- Content-based thread persistence (threads re-anchor when code changes)
- Markdown-formatted AI responses
- Clean, understandable code
- Context window management (full file <1000 lines, otherwise ±100 + scope)

### Nice to Have:
- Polished UI/UX
- Smart context management for AI prompts
- Thoughtful edge case handling
- Orphaned thread management
- Clear documentation of trade-offs
- Keyboard shortcuts
- Thread collapsing/resolution

## Technical Stack

**Recommended Stack:**
- Frontend: React 18 + TypeScript
- Editor: Monaco Editor (via `@monaco-editor/react`)
- State Management: Zustand
- UI Components: ShadCN UI
- Styling: Tailwind CSS
- AI Provider: OpenAI API (via `openai` npm package)
- Build Tool: Vite
- Language Detection: Custom implementation (with fallback to manual selection)

**Key Dependencies:**
- `react`, `react-dom`
- `@monaco-editor/react`
- `zustand`
- `openai`
- `shadcn/ui` components (Button, Dialog, Dropdown, etc.)
- `tailwindcss`
- Markdown renderer (e.g., `react-markdown` with syntax highlighting)

---

Remember: We're evaluating your technical skills, product thinking, and how you approach building something new. Show us how you work through problems, make tradeoffs, and build with users in mind.

