import { CommentThread } from '../types'

interface ThreadListProps {
  threads: CommentThread[]
  activeThreadId: string | null
  onSelectThread: (threadId: string) => void
  onCloseThread: (threadId: string) => void
}

export default function ThreadList({
  threads,
  activeThreadId,
  onSelectThread,
  onCloseThread,
}: ThreadListProps) {
  if (threads.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500 text-sm">
        No threads yet. Select code to create a thread.
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {threads.map((thread) => (
        <div
          key={thread.id}
          className={`p-3 border rounded-lg cursor-pointer transition-colors ${
            activeThreadId === thread.id
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
          onClick={() => onSelectThread(thread.id)}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-medium text-gray-900">
              Lines {thread.startLine}-{thread.endLine}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onCloseThread(thread.id)
              }}
              className="text-gray-400 hover:text-gray-600 text-xs"
              aria-label="Close thread"
            >
              ×
            </button>
          </div>
          <div className="text-xs text-gray-600">
            {thread.comments.length} comment{thread.comments.length !== 1 ? 's' : ''}
          </div>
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
      ))}
    </div>
  )
}

