# Project Brief

> **Status**: Active Development
> **Last Updated**: 2025-01-27

## Project Overview

AI-Powered Code Review Assistant is a standalone web application that provides intelligent, contextual code review feedback. Engineers can paste code, select specific sections, and receive AI-powered feedback on those exact selections. The tool supports multiple independent conversation threads tied to specific code blocks, with intelligent thread persistence when code is edited.

## Core Requirements

### Primary Goals
- Enable block-level code review with AI assistance
- Support multiple independent conversation threads on the same code file
- Provide contextual AI feedback that understands surrounding code
- Maintain thread positions intelligently when code is edited (content-based anchoring)
- Auto-detect programming languages with manual fallback
- Deliver markdown-formatted AI responses with code highlighting

### Success Criteria
- Users can select code blocks and receive contextual AI feedback
- Multiple threads can exist independently on the same file
- Threads re-anchor correctly when code is edited
- Language detection works for common languages
- AI responses are properly formatted and contextual
- Application is functional and demonstrates core workflow

## Project Scope

### In Scope
- Code editor with syntax highlighting (Monaco Editor)
- Selection-based thread creation
- Multiple independent conversation threads
- Content-based thread anchoring (threads track code content, not just line numbers)
- Language auto-detection with manual fallback
- OpenAI API integration
- Context window management (full file <1000 lines, otherwise ±100 lines + scope)
- Markdown rendering for AI responses
- Web application (not desktop)
- Ephemeral state (no persistence required)

### Out of Scope
- Team collaboration features
- Code persistence/saving
- File upload/download
- User authentication
- Backend server (direct API calls from frontend)
- WordPress integration (inspiration only, not required)
- Real-time collaboration
- Thread history persistence across sessions
- Multi-file support

## Key Constraints

- Must be standalone (no external services/credentials from evaluators)
- Must work with multiple programming languages
- Must use OpenAI API (with ability to swap providers)
- Tech stack: React + TypeScript + Monaco Editor + Zustand + ShadCN UI + Tailwind CSS
- Build time: 1 day prototype
- No persistence required (ephemeral state)

## Stakeholders

- Primary Users: Software developers
- Evaluators: Project reviewers/assessors

## Timeline

- **Phase 1**: Core UI (1-1.5 hours)
- **Phase 2**: AI Integration (1.5-2 hours)
- **Phase 3**: Multiple Threads & Persistence (2-2.5 hours)
- **Phase 4**: Polish & Documentation (0.5-1 hour)

**Total Estimated Time**: 5-7 hours

---

**Note**: This is the foundation document that shapes all other memory bank files. Update this when project scope or goals change significantly.
