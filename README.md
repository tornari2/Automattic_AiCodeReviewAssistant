# AI Code Review Assistant

A standalone AI assistant that provides intelligent, contextual code review feedback. Engineers can paste code, select specific sections, and receive AI-powered feedback on those exact selections.

## Features

- **Code Editor Interface**: Monaco Editor integration with syntax highlighting for multiple programming languages
- **Selection-Based Interaction**: Highlight specific code sections and create comment threads
- **Contextual AI Responses**: AI receives surrounding code context for meaningful feedback
- **Inline Conversation Threads**: Comments and AI responses visually tied to specific code sections
- **Multiple Conversation Threads**: Support for multiple independent discussions about different parts of the same code file
- **Language Detection**: Auto-detect programming languages from code patterns

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Editor**: Monaco Editor (via `@monaco-editor/react`)
- **State Management**: Zustand
- **UI Components**: ShadCN UI
- **Styling**: Tailwind CSS
- **AI Provider**: OpenAI API
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```env
   VITE_OPENAI_API_KEY=your_api_key_here
   ```

### Development

Start the development server:

```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

### Type Checking

Run TypeScript type checking:

```bash
npm run typecheck
```

## Project Setup

This project was initialized with:

- **Vite**: Fast build tool and dev server
- **React 19**: UI library
- **TypeScript**: Type safety
- **Tailwind CSS v4**: Utility-first CSS framework
- **Monaco Editor**: Code editor component

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run typecheck` - Type check TypeScript files

## License

ISC

