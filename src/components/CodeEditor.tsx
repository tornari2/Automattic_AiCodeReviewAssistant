import { Editor } from '@monaco-editor/react'
import { editor } from 'monaco-editor'

interface CodeEditorProps {
  value: string
  language: string
  onChange?: (value: string | undefined) => void
  onSelectionChange?: (selection: { startLine: number; endLine: number } | null) => void
}

export default function CodeEditor({
  value,
  language,
  onChange,
  onSelectionChange,
}: CodeEditorProps) {
  const handleEditorDidMount = (editor: editor.IStandaloneCodeEditor) => {
    // Set up selection change listener
    editor.onDidChangeCursorSelection(() => {
      const selection = editor.getSelection()
      if (selection && !selection.isEmpty()) {
        const startLine = selection.startLineNumber
        const endLine = selection.endLineNumber
        onSelectionChange?.({ startLine, endLine })
      } else {
        onSelectionChange?.(null)
      }
    })
  }

  return (
    <div className="h-full w-full border border-gray-300 rounded-lg overflow-hidden">
      <Editor
        height="100%"
        language={language}
        value={value}
        onChange={onChange}
        onMount={handleEditorDidMount}
        theme="vs-light"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          wordWrap: 'on',
          tabSize: 2,
        }}
      />
    </div>
  )
}

