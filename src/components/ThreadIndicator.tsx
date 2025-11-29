interface ThreadIndicatorProps {
  lineNumber: number
  threadCount: number
  onClick: () => void
}

export default function ThreadIndicator({
  lineNumber,
  threadCount,
  onClick,
}: ThreadIndicatorProps) {
  return (
    <div
      className="absolute left-0 w-3 h-3 bg-blue-500 rounded-full cursor-pointer hover:bg-blue-600 transition-colors"
      style={{ top: `${(lineNumber - 1) * 19}px` }} // Approximate line height
      onClick={onClick}
      title={`${threadCount} thread${threadCount !== 1 ? 's' : ''} on line ${lineNumber}`}
      aria-label={`${threadCount} thread${threadCount !== 1 ? 's' : ''} on line ${lineNumber}`}
    >
      <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
        {threadCount}
      </span>
    </div>
  )
}

