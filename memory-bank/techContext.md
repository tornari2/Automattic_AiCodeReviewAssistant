# Technical Context

> **Status**: Implementation Complete ✅
> **Last Updated**: 2025-11-29

## Technologies Used

### Core Technologies
- **React**: 19.2.0 - UI framework
- **TypeScript**: 5.9.3 - Type safety and developer experience
- **Vite**: 7.2.4 - Build tool and dev server

### Frameworks & Libraries
- **Monaco Editor**: 0.55.1 (via `@monaco-editor/react` 4.7.0) - Code editor with syntax highlighting ✅
- **Zustand**: 5.0.8 - State management (implemented in `src/store/useAppStore.ts`) ✅
- **Tailwind CSS**: 4.1.17 - Utility-first CSS framework ✅
- **OpenAI SDK**: 6.9.1 (via `openai` npm package) - AI API integration ✅
- **React Markdown**: Latest - Markdown rendering for AI responses ✅

### UI Components
- **Radix UI**: Installed but using custom Tailwind components
  - `@radix-ui/react-dialog`: 1.1.15
  - `@radix-ui/react-scroll-area`: 1.2.10
  - `@radix-ui/react-select`: 2.2.6
- **Lucide React**: 0.555.0 - Icons (installed, available for use)

### Tools & Services
- **OpenAI API**: GPT-4o-mini (default, configurable via env) ✅
- **Node.js**: Latest LTS - Runtime environment
- **npm**: Package manager

## Development Setup

### Prerequisites
- ✅ Node.js 18+ installed
- ✅ npm package manager
- ✅ OpenAI API key (optional, for full AI features)

### Installation Complete ✅
All dependencies installed and configured:
```bash
# Core dependencies
- react, react-dom, typescript
- vite, @vitejs/plugin-react
- @monaco-editor/react, monaco-editor
- zustand
- openai
- react-markdown

# Dev dependencies
- tailwindcss, @tailwindcss/postcss (v4)
- postcss, autoprefixer
- @types/node, @types/react, @types/react-dom
```

### Environment Variables
- `VITE_OPENAI_API_KEY`: OpenAI API key for AI service (optional for UI testing)
- `VITE_OPENAI_MODEL`: Optional, defaults to "gpt-4o-mini"

**Status**: Environment variable support implemented, `.env.example` created

### Local Development ✅
```bash
# Start dev server
npm run dev          # Opens at http://localhost:3000

# Build for production
npm run build        # Outputs to dist/

# Preview production build
npm run preview

# Type checking
npm run typecheck    # TypeScript validation
```

**Status**: All scripts working ✅

## Technical Constraints

### Performance Constraints ✅
- ✅ Context window management: Full file if <1000 lines, otherwise ±100 lines + scope
- ✅ Thread re-anchoring: Efficient (non-blocking, implemented)
- ✅ Monaco Editor: Handles files up to ~10,000 lines reasonably

### Security Constraints ✅
- ✅ API key stored in environment variable (never committed)
- ⚠️ Frontend-only implementation (for production, would need backend proxy)
- ✅ No user data persistence (ephemeral state only - by design for MVP)

### Platform Constraints ✅
- ✅ Web application (browser-based)
- ✅ Desktop-first design (responsive layout)
- ✅ Modern browser support (Chrome, Firefox, Safari, Edge)

## Dependencies ✅

### Critical Dependencies (All Installed)
- ✅ **@monaco-editor/react**: 4.7.0 - Core editor functionality
- ✅ **zustand**: 5.0.8 - Thread state management (implemented)
- ✅ **openai**: 6.9.1 - AI API integration (implemented)
- ✅ **react-markdown**: Latest - Render AI responses (implemented)
- ✅ **tailwindcss**: 4.1.17 - Styling framework

### Dependency Management ✅
- ✅ Using npm for package management
- ✅ TypeScript for type safety
- ✅ All dependencies latest stable versions
- ✅ Package.json configured with all required dependencies

## Build & Deployment ✅

### Build Process ✅
```bash
npm run build
```
- ✅ Vite bundles the application
- ✅ Outputs to `dist/` directory
- ✅ Static files ready for deployment
- ✅ Build size: ~444KB (gzipped: ~135KB)

### Deployment Process ✅
- ✅ Static site hosting ready (Vercel, Netlify, GitHub Pages, etc.)
- ✅ No backend required
- ✅ Environment variables configured in hosting platform
- ✅ Build output verified and working

### CI/CD
- ⏳ Not implemented (not required for MVP)
- Could add GitHub Actions for production deployment

## Testing Infrastructure ✅

- ✅ **Manual Testing**: All features tested and working
- ✅ **Build Testing**: Production builds successful
- ✅ **Type Checking**: TypeScript validation passing
- ⏳ **Unit Tests**: Not implemented (not required for MVP)
- ⏳ **Integration Tests**: Not implemented (not required for MVP)

## Architecture Highlights ✅

### State Management ✅
- ✅ Zustand store implemented in `src/store/useAppStore.ts`
- ✅ Thread state: `Map<string, CommentThread>`
- ✅ Code state: `string + language + lineCount`
- ✅ Selection state: `{ startLine: number; endLine: number } | null`
- ✅ Active thread tracking

### Thread Anchoring Strategy ✅
- ✅ Content-based anchoring (Option B) - Implemented
- ✅ Each thread stores `anchorText` property
- ✅ On code change: Search for anchor text, update line numbers
- ✅ Mark orphaned threads if anchor not found
- ✅ Implemented in `src/utils/threadAnchoring.ts`

### Context Extraction ✅
- ✅ Full file if <1000 lines
- ✅ Otherwise: ±100 lines + function/class scope
- ✅ Parse code to find function/class boundaries
- ✅ Implemented in `src/services/contextExtraction.ts`
- ✅ Integrated with OpenAI service

### Language Detection ✅
- ✅ Custom implementation in `src/utils/languageDetection.ts`
- ✅ Pattern-based detection for 9 languages
- ✅ Confidence scoring
- ✅ Manual fallback option in UI
- ✅ Integrated with code editor

## File Structure ✅

```
src/
├── components/          ✅ All components created
│   ├── CodeEditor.tsx
│   ├── LanguageSelector.tsx
│   ├── ThreadPanel.tsx
│   ├── ThreadList.tsx
│   └── ThreadIndicator.tsx
├── services/            ✅ All services implemented
│   ├── openaiService.ts
│   └── contextExtraction.ts
├── store/               ✅ State management complete
│   └── useAppStore.ts
├── types/               ✅ Type definitions
│   └── index.ts
├── utils/               ✅ Utility functions
│   ├── languageDetection.ts
│   └── threadAnchoring.ts
└── App.tsx              ✅ Main application (fully integrated)
```

## Implementation Status

### Completed ✅
- ✅ All core technologies integrated
- ✅ All dependencies installed and working
- ✅ Build system configured
- ✅ State management implemented
- ✅ All services created
- ✅ All utilities implemented
- ✅ TypeScript types defined
- ✅ Production builds working

### Configuration Files ✅
- ✅ `vite.config.ts` - Vite configuration
- ✅ `tsconfig.json` - TypeScript configuration
- ✅ `tailwind.config.js` - Tailwind configuration
- ✅ `postcss.config.js` - PostCSS configuration
- ✅ `package.json` - All dependencies listed

---

**Note**: This file documents the technical stack and development environment. All technologies listed are implemented and working.
