# Testing Guide - AI Code Review Assistant

## What Has Been Built

### ✅ Completed Components

1. **CodeEditor Component** (`src/components/CodeEditor.tsx`)
   - Monaco Editor integration
   - Syntax highlighting for multiple languages
   - Selection tracking (line ranges)
   - Real-time code editing

2. **LanguageSelector Component** (`src/components/LanguageSelector.tsx`)
   - Dropdown for language selection
   - Shows auto-detected language suggestion
   - Supports: TypeScript, JavaScript, Python, Java, C++, HTML, CSS, JSON

3. **Thread UI Components** (Created but not yet integrated):
   - `ThreadPanel.tsx` - Display individual thread conversations
   - `ThreadList.tsx` - Sidebar showing all active threads
   - `ThreadIndicator.tsx` - Visual markers in editor gutter

### ✅ Completed Services

1. **Language Detection** (`src/utils/languageDetection.ts`)
   - Pattern-based auto-detection
   - Confidence scoring
   - Supports 9 languages
   - Returns language with confidence level

2. **OpenAI Service** (`src/services/openaiService.ts`)
   - API integration ready
   - Error handling
   - Code review prompt building
   - Requires `VITE_OPENAI_API_KEY` environment variable

3. **Context Extraction** (`src/services/contextExtraction.ts`)
   - Full file context for files < 1000 lines
   - Partial context (±100 lines + scope) for larger files
   - Function/class scope detection
   - Line number tracking

### ✅ Type Definitions

- `src/types/index.ts` - All TypeScript interfaces:
  - `Comment`
  - `CommentThread`
  - `AppState`

## Current Application State

### What Works Right Now

1. ✅ **Code Editor** - Fully functional
   - Edit code in Monaco Editor
   - Syntax highlighting for all supported languages
   - Language selection dropdown

2. ✅ **Language Auto-Detection** - Working
   - Automatically detects language when code changes
   - Shows detected language suggestion
   - Auto-applies if confidence > 70%

3. ✅ **Code Selection** - Working
   - Select text in editor
   - Shows selected line range below editor
   - Tracks start and end line numbers

### What's Not Yet Integrated

1. ⏳ **Thread Management** - Components created but not connected
   - No Zustand store yet
   - Thread creation not implemented
   - Thread UI not displayed

2. ⏳ **AI Integration** - Service ready but not called
   - OpenAI service exists but not connected to UI
   - No thread creation flow
   - No AI response display

3. ⏳ **Thread Anchoring** - Not implemented yet
   - Content-based anchoring not set up
   - Thread persistence not implemented

## How to Test Current Features

### 1. Start the Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### 2. Test Code Editor

**Test Syntax Highlighting:**
1. Open the app
2. The editor shows a sample TypeScript function
3. Change the language using the dropdown
4. Observe syntax highlighting change

**Test Languages:**
- TypeScript
- JavaScript
- Python
- Java
- C++
- HTML
- CSS
- JSON

### 3. Test Language Auto-Detection

**Test Detection:**
1. Clear the editor
2. Paste this Python code:
```python
def hello_world():
    print("Hello, World!")
    return True

if __name__ == "__main__":
    hello_world()
```
3. Watch for the "Use detected: python" button to appear
4. Click it to apply the detected language

**Test Different Languages:**

**JavaScript:**
```javascript
function example() {
    console.log("Hello");
    const x = 42;
    return x;
}
```

**Python:**
```python
def calculate(x, y):
    return x + y

result = calculate(5, 3)
print(result)
```

**Java:**
```java
public class Example {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}
```

**HTML:**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Test</title>
</head>
<body>
    <div>Hello World</div>
</body>
</html>
```

### 4. Test Code Selection

**Test Selection Tracking:**
1. Click and drag to select code in the editor
2. A blue box should appear below showing: "Selected: Lines X - Y"
3. Try selecting:
   - Single line
   - Multiple lines
   - Empty selection (box should disappear)

**Test Selection Changes:**
1. Select some code
2. Click elsewhere (selection clears)
3. Select different code
4. Observe the line numbers update

### 5. Test Editor Features

**Test Editing:**
- Type new code
- Edit existing code
- Delete code
- Copy/paste code

**Test Editor Options:**
- Word wrap is enabled
- No minimap (cleaner view)
- Line numbers visible
- Syntax highlighting active

## Testing Checklist

### ✅ Basic Functionality

- [x] Editor loads and displays code
- [x] Syntax highlighting works
- [x] Language can be changed via dropdown
- [x] Language auto-detection works
- [x] Code selection tracking works
- [x] Selected range displays correctly
- [x] Editor responds to code changes

### ⏳ Not Yet Testable

- [ ] Thread creation (needs Zustand store)
- [ ] AI responses (needs thread creation + API key)
- [ ] Multiple threads (needs state management)
- [ ] Thread anchoring (needs implementation)
- [ ] Thread UI display (components ready, not integrated)

## Testing with Sample Code

### TypeScript Example
```typescript
interface User {
  id: number
  name: string
  email: string
}

function getUserById(id: number): User | null {
  // Implementation here
  return null
}
```

### Python Example
```python
class Calculator:
    def __init__(self):
        self.result = 0
    
    def add(self, x: int) -> int:
        self.result += x
        return self.result
```

### JavaScript Example
```javascript
const fetchData = async (url) => {
  try {
    const response = await fetch(url)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error:', error)
    throw error
  }
}
```

## Next Steps for Full Testing

To test the complete application, we still need:

1. **Zustand Store Setup** (Task 9)
   - Thread state management
   - Code state management
   - Selection state management

2. **Thread Creation Flow** (Task 8)
   - "Create Thread" button/action
   - Thread creation from selection
   - Thread UI integration

3. **AI Integration** (Tasks 6, 7)
   - Connect OpenAI service to thread creation
   - Display AI responses in threads
   - Handle loading and error states

4. **Environment Setup**
   - `.env` file with `VITE_OPENAI_API_KEY`
   - API key configured

## Running Tests

### Type Checking
```bash
npm run typecheck
```

### Build Test
```bash
npm run build
```

### Production Preview
```bash
npm run build
npm run preview
```

## Known Limitations

1. **No Thread Management Yet** - Components exist but aren't connected
2. **No AI Integration Yet** - Service ready but not called
3. **No Persistence** - State resets on page refresh
4. **No Thread Anchoring** - Threads won't survive code edits yet

## Debugging Tips

1. **Check Browser Console** - For any runtime errors
2. **Check Network Tab** - For API calls (when implemented)
3. **React DevTools** - For component state inspection
4. **Monaco Editor** - Has built-in debugging features

## Expected Behavior

### Working Now:
- ✅ Code editing works smoothly
- ✅ Language detection happens automatically
- ✅ Selection tracking updates in real-time
- ✅ UI is responsive and clean

### Coming Next:
- ⏳ Thread creation on selection
- ⏳ AI-powered code reviews
- ⏳ Multiple concurrent threads
- ⏳ Thread persistence through code edits

