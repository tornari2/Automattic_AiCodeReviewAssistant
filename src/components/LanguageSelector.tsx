interface LanguageSelectorProps {
  value: string
  onChange: (language: string) => void
  detectedLanguage?: string | null
  showDetected?: boolean
}

const languages = [
  { value: 'typescript', label: 'TypeScript' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'cpp', label: 'C++' },
  { value: 'html', label: 'HTML' },
  { value: 'css', label: 'CSS' },
  { value: 'json', label: 'JSON' },
  { value: 'plaintext', label: 'Plain Text' },
]

export default function LanguageSelector({
  value,
  onChange,
  detectedLanguage,
  showDetected = true,
}: LanguageSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        {languages.map((lang) => (
          <option key={lang.value} value={lang.value}>
            {lang.label}
          </option>
        ))}
      </select>
      {showDetected && detectedLanguage && detectedLanguage !== value && (
        <button
          onClick={() => onChange(detectedLanguage)}
          className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
          title={`Auto-detected: ${detectedLanguage}`}
        >
          Use detected: {detectedLanguage}
        </button>
      )}
    </div>
  )
}

