import { CommentThread } from '../types'
import ReactMarkdown from 'react-markdown'

// Simple date formatting helper
function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp)
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

interface ThreadPanelProps {
  thread: CommentThread
  onClose: () => void
  onAddComment?: (content: string) => void
}

export default function ThreadPanel({
  thread,
  onClose,
  onAddComment,
}: ThreadPanelProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-4 w-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-gray-900">
            Thread at Lines {thread.startLine}-{thread.endLine}
          </h3>
          {thread.isOrphaned && (
            <span className="text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded inline-block mt-1">
              Orphaned
            </span>
          )}
          {thread.isResolved && (
            <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded inline-block mt-1">
              Resolved
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
          aria-label="Close thread"
        >
          ×
        </button>
      </div>

      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
        {thread.comments.length === 0 ? (
          <p className="text-sm text-gray-500 italic">No comments yet. Add a comment below.</p>
        ) : (
          thread.comments.map((comment) => (
            <div
              key={comment.id}
              className={`p-3 rounded-lg ${
                comment.role === 'user'
                  ? 'bg-blue-50 border border-blue-200'
                  : 'bg-gray-50 border border-gray-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  {comment.role === 'user' ? 'You' : 'AI Assistant'}
                </span>
                <span className="text-xs text-gray-500">
                  {formatTimestamp(comment.timestamp)}
                </span>
              </div>
              <div className="text-sm text-gray-800 prose prose-sm max-w-none">
                {comment.role === 'assistant' ? (
                  <ReactMarkdown
                    components={{
                      code: ({ node, className, children, ...props }) => {
                        const match = /language-(\w+)/.exec(className || '')
                        return match ? (
                          <code className={className} {...props}>
                            {children}
                          </code>
                        ) : (
                          <code className="bg-gray-200 px-1 py-0.5 rounded text-xs" {...props}>
                            {children}
                          </code>
                        )
                      },
                      pre: ({ children }) => (
                        <pre className="bg-gray-800 text-gray-100 p-3 rounded overflow-x-auto text-xs my-2">
                          {children}
                        </pre>
                      ),
                      p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                      ul: ({ children }) => <ul className="list-disc list-inside mb-2 space-y-1">{children}</ul>,
                      ol: ({ children }) => <ol className="list-decimal list-inside mb-2 space-y-1">{children}</ol>,
                      li: ({ children }) => <li className="ml-2">{children}</li>,
                      strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                    }}
                  >
                    {comment.content}
                  </ReactMarkdown>
                ) : (
                  <div className="whitespace-pre-wrap">{comment.content}</div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {onAddComment && (
        <div className="mt-4 border-t border-gray-200 pt-4">
          <textarea
            id={`thread-${thread.id}-comment`}
            placeholder="Add a comment or ask a question..."
            className="w-full p-2 border border-gray-300 rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                const content = e.currentTarget.value.trim()
                if (content) {
                  onAddComment(content)
                  e.currentTarget.value = ''
                }
              }
            }}
          />
          <p className="text-xs text-gray-500 mt-1">
            Press {navigator.platform.includes('Mac') ? 'Cmd' : 'Ctrl'}+Enter to send
          </p>
        </div>
      )}
    </div>
  )
}
