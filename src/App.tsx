import { useState, useEffect } from 'react'
import CodeEditor from './components/CodeEditor'
import LanguageSelector from './components/LanguageSelector'
import ThreadPanel from './components/ThreadPanel'
import ThreadList from './components/ThreadList'
import { detectLanguage } from './utils/languageDetection'
import { useAppStore } from './store/useAppStore'
import { getCodeReview, isApiKeyConfigured } from './services/openaiService'
import { extractContext } from './services/contextExtraction'
import { reanchorThreads } from './utils/threadAnchoring'

function App() {
  const {
    code,
    language,
    selectedRange,
    threads,
    activeThreadId,
    setCode,
    setLanguage,
    setSelectedRange,
    setActiveThreadId,
    createThread,
    addCommentToThread,
    deleteThread,
    updateThread,
  } = useAppStore()

  const [detectedLanguage, setDetectedLanguage] = useState<string | null>(null)
  const [isLoadingAI, setIsLoadingAI] = useState(false)
  const [aiError, setAiError] = useState<string | null>(null)

  // Auto-detect language when code changes
  useEffect(() => {
    if (code.trim().length > 0) {
      const detection = detectLanguage(code)
      if (detection.confidence > 0.5) {
        setDetectedLanguage(detection.language)
        if (detection.confidence > 0.7 && language === 'typescript') {
          setLanguage(detection.language)
        }
      } else {
        setDetectedLanguage(null)
      }
    } else {
      setDetectedLanguage(null)
    }
  }, [code, language, setLanguage])

  // Re-anchor threads when code changes
  useEffect(() => {
    if (threads.size > 0) {
      const reanchored = reanchorThreads(threads, code)
      // Update threads that changed
      for (const [threadId, thread] of reanchored.entries()) {
        const original = threads.get(threadId)
        if (original && (
          original.startLine !== thread.startLine ||
          original.endLine !== thread.endLine ||
          original.isOrphaned !== thread.isOrphaned
        )) {
          updateThread(threadId, {
            startLine: thread.startLine,
            endLine: thread.endLine,
            isOrphaned: thread.isOrphaned,
          })
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]) // Only re-anchor when code changes

  // Handle thread creation from selection
  const handleCreateThread = async () => {
    if (!selectedRange) return

    const lines = code.split('\n')
    const selectedCode = lines.slice(selectedRange.startLine - 1, selectedRange.endLine).join('\n')

    if (!selectedCode.trim()) {
      alert('Please select some code to create a thread')
      return
    }

    // Create thread
    const threadId = createThread(
      selectedRange.startLine,
      selectedRange.endLine,
      selectedCode,
      language
    )

    // Add initial user comment (optional - could be empty)
    // For now, we'll add a placeholder or let user add first comment

    // Get AI feedback
    setIsLoadingAI(true)
    setAiError(null)

    try {
      const context = extractContext({
        code,
        startLine: selectedRange.startLine,
        endLine: selectedRange.endLine,
        language,
      })

      const response = await getCodeReview({
        code: context.contextCode,
        selectedCode: context.selectedCode,
        language,
        context: context.contextCode,
      })

      // Add AI response to thread
      addCommentToThread(threadId, 'assistant', response.feedback)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to get AI feedback'
      setAiError(errorMessage)
      
      // Add error message as comment
      addCommentToThread(
        threadId,
        'assistant',
        `⚠️ **Error**: ${errorMessage}\n\nMake sure you have set \`VITE_OPENAI_API_KEY\` in your \`.env\` file.`
      )
    } finally {
      setIsLoadingAI(false)
    }
  }

  const handleAddComment = async (threadId: string, content: string) => {
    if (!content.trim()) return

    // Add user comment
    addCommentToThread(threadId, 'user', content)

    // Get AI response
    setIsLoadingAI(true)
    setAiError(null)

    try {
      const thread = threads.get(threadId)
      if (!thread) return

      const context = extractContext({
        code,
        startLine: thread.startLine,
        endLine: thread.endLine,
        language: thread.language,
      })

      const response = await getCodeReview({
        code: context.contextCode,
        selectedCode: context.selectedCode,
        language: thread.language,
        question: content,
        context: context.contextCode,
      })

      addCommentToThread(threadId, 'assistant', response.feedback)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to get AI feedback'
      setAiError(errorMessage)
      addCommentToThread(
        threadId,
        'assistant',
        `⚠️ **Error**: ${errorMessage}`
      )
    } finally {
      setIsLoadingAI(false)
    }
  }

  const threadsArray = Array.from(threads.values())
  const activeThread = activeThreadId ? threads.get(activeThreadId) : null

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-gray-900">
            AI Code Review Assistant
          </h1>
          <div className="flex items-center gap-2">
            {isApiKeyConfigured() ? (
              <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                ✓ API Key Configured
              </span>
            ) : (
              <span className="px-3 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                ⚠ API Key Not Set
              </span>
            )}
          </div>
        </div>

        {aiError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-800">{aiError}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Editor Area */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-800">Code Editor</h2>
                <div className="flex items-center gap-3">
                  <LanguageSelector
                    value={language}
                    onChange={setLanguage}
                    detectedLanguage={detectedLanguage}
                    showDetected={true}
                  />
                  {selectedRange && (
                    <button
                      onClick={handleCreateThread}
                      disabled={isLoadingAI}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-sm font-medium"
                    >
                      {isLoadingAI ? 'Loading...' : 'Ask AI'}
                    </button>
                  )}
                </div>
              </div>

              <div className="h-[600px] relative">
                <CodeEditor
                  value={code}
                  language={language}
                  onChange={(value) => setCode(value || '')}
                  onSelectionChange={setSelectedRange}
                />
              </div>

              {selectedRange && (
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                  <p className="text-sm text-blue-800">
                    Selected: Lines {selectedRange.startLine} - {selectedRange.endLine}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Thread List */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Threads</h2>
              <ThreadList
                threads={threadsArray}
                activeThreadId={activeThreadId}
                onSelectThread={setActiveThreadId}
                onCloseThread={deleteThread}
              />
            </div>

            {/* Active Thread Panel */}
            {activeThread && (
              <div className="bg-white rounded-lg shadow-sm">
                <ThreadPanel
                  thread={activeThread}
                  onClose={() => setActiveThreadId(null)}
                  onAddComment={(content) => handleAddComment(activeThread.id, content)}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
