import OpenAI from 'openai'

const apiKey = import.meta.env.VITE_OPENAI_API_KEY

if (!apiKey) {
  console.warn('VITE_OPENAI_API_KEY is not set. AI features will not work.')
}

const openai = apiKey
  ? new OpenAI({
      apiKey,
      dangerouslyAllowBrowser: true, // Note: In production, API calls should go through a backend
    })
  : null

/**
 * Check if OpenAI API key is configured
 */
export function isApiKeyConfigured(): boolean {
  return !!apiKey
}

export interface CodeReviewRequest {
  code: string
  selectedCode: string
  language: string
  question?: string
  context?: string // Additional context about the code
}

export interface CodeReviewResponse {
  feedback: string // Markdown formatted feedback
  suggestions?: string[]
}

/**
 * Get AI-powered code review feedback
 */
export async function getCodeReview(
  request: CodeReviewRequest
): Promise<CodeReviewResponse> {
  if (!openai) {
    throw new Error('OpenAI API key is not configured')
  }

  const prompt = buildPrompt(request)

  try {
    const completion = await openai.chat.completions.create({
      model: import.meta.env.VITE_OPENAI_MODEL || 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content:
            'You are an expert code reviewer. Provide helpful, constructive feedback on code selections. Format your responses using Markdown. Be concise but thorough.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    })

    const feedback = completion.choices[0]?.message?.content || 'No response received'

    return {
      feedback,
    }
  } catch (error) {
    console.error('OpenAI API error:', error)
    throw new Error(
      error instanceof Error ? error.message : 'Failed to get AI feedback'
    )
  }
}

/**
 * Build the prompt for code review
 */
function buildPrompt(request: CodeReviewRequest): string {
  let prompt = `Review the following ${request.language} code selection:\n\n`
  
  if (request.context) {
    prompt += `Context (surrounding code):\n\`\`\`${request.language}\n${request.context}\n\`\`\`\n\n`
  }
  
  prompt += `Selected code:\n\`\`\`${request.language}\n${request.selectedCode}\n\`\`\`\n\n`
  
  if (request.question) {
    prompt += `User's question: ${request.question}\n\n`
  }
  
  prompt += `Please provide:\n`
  prompt += `1. A brief analysis of the code\n`
  prompt += `2. Any potential issues or improvements\n`
  prompt += `3. Best practices or suggestions\n`
  prompt += `Format your response using Markdown.`
  
  return prompt
}

