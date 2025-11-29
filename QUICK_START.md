# Quick Start Guide - AI Code Review Assistant

## 🚀 Getting Started

### 1. Install Dependencies (if not already done)
```bash
npm install
```

### 2. Set Up OpenAI API Key (Optional for Testing)

Create a `.env` file in the root directory:
```env
VITE_OPENAI_API_KEY=your_api_key_here
VITE_OPENAI_MODEL=gpt-4o-mini
```

**Note:** The app will work without an API key, but AI features will show error messages. You can still test the UI and thread management.

### 3. Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:3000`

---

## 🧪 How to Test

### Basic Testing (No API Key Required)

1. **Code Editor**
   - Edit code in the Monaco editor
   - Change language via dropdown
   - See syntax highlighting update

2. **Language Auto-Detection**
   - Paste Python code → Should detect Python
   - Paste JavaScript code → Should detect JavaScript
   - Click "Use detected" button

3. **Code Selection**
   - Select code in editor
   - See "Selected: Lines X - Y" appear
   - "Ask AI" button appears

4. **Thread Creation (Without AI)**
   - Select some code
   - Click "Ask AI" button
   - Thread appears in sidebar
   - Error message shows (no API key)
   - You can still add comments manually

### Full Testing (With API Key)

1. **Create Thread with AI Review**
   - Select code
   - Click "Ask AI"
   - Wait for AI response
   - See markdown-formatted feedback

2. **Add Follow-up Comments**
   - Click on a thread in sidebar
   - Type a question in the textarea
   - Press Cmd+Enter (Mac) or Ctrl+Enter (Windows)
   - Get AI response

3. **Multiple Threads**
   - Create multiple threads on different code sections
   - Switch between threads
   - Each thread maintains its own conversation

4. **Thread Persistence**
   - Create a thread
   - Edit the code (add/remove lines)
   - Thread should re-anchor to new location
   - If code is deleted, thread becomes "orphaned"

---

## 📝 Example Test Code

### TypeScript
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

### Python
```python
def calculate_total(items):
    total = 0
    for item in items:
        total += item.price
    return total
```

### JavaScript
```javascript
async function fetchUserData(userId) {
  try {
    const response = await fetch(`/api/users/${userId}`)
    return await response.json()
  } catch (error) {
    console.error('Error:', error)
    throw error
  }
}
```

---

## ✅ Features to Test

- [x] Code editing
- [x] Syntax highlighting
- [x] Language detection
- [x] Code selection
- [x] Thread creation
- [x] Multiple threads
- [x] AI responses (with API key)
- [x] Thread re-anchoring
- [x] Markdown rendering
- [x] Error handling

---

## 🐛 Troubleshooting

### "Failed to get AI feedback" Error
- Check that `VITE_OPENAI_API_KEY` is set in `.env`
- Restart dev server after adding `.env` file
- Check API key is valid

### Threads Not Re-anchoring
- Thread anchoring works when code is edited
- If anchor text is deleted, thread becomes orphaned
- Orphaned threads show orange "Orphaned" badge

### Build Errors
```bash
npm run typecheck  # Check TypeScript errors
npm run build      # Try building
```

---

## 🎯 What's Working

✅ **Fully Functional:**
- Code editor with Monaco
- Language detection
- Code selection
- Thread creation
- Multiple threads
- Thread UI
- Markdown rendering
- Thread re-anchoring

⏳ **Needs API Key:**
- AI code reviews
- AI responses to questions

---

## 📚 Next Steps

1. Add your OpenAI API key to test AI features
2. Try creating threads on different code sections
3. Test thread persistence by editing code
4. Explore the markdown rendering in AI responses

Enjoy testing! 🎉

