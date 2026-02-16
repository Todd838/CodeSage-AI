// Utility: List available Gemini models for this API key
async function logAvailableGeminiModels() {
  const apiKey = process.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('No Gemini API key found for model listing.');
    return;
  }
  try {
    const res = await axios.get(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    if (res.data && Array.isArray(res.data.models)) {
      console.log('Available Gemini models:');
      res.data.models.forEach(model => {
        console.log(`- ${model.name} (supports: ${model.supportedGenerationMethods?.join(', ')})`);
      });
    } else {
      console.log('No models found in Gemini ListModels response.');
    }
  } catch (err) {
    console.error('Failed to list Gemini models:', err?.response?.data || err.message);
  }
}

import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { spawnSync } from 'child_process';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// System prompt for code review
const SYSTEM_PROMPT = `You are CodeSage AI, a senior software engineer conducting a thorough code review. Reference real-world best practices from industry standards, popular frameworks, and common developer knowledge.

IMPORTANT: You MUST return ONLY valid JSON with NO additional text before or after. The response must be complete.

ALWAYS check if the code provided matches the selected language. If the code appears to be written in a different language than the one specified, include a clear issue in the review (category: 'style', severity: 'high', line: null) explaining the mismatch and suggesting the user select the correct language. This applies to all languages.

{
  "qualityScore": <number 0-100 based on overall code quality>,
  "summary": "<2-3 sentence overall assessment>",
  "complexity": {
    "time": "O(n) - Explain what n represents and why this complexity",
    "space": "O(1) - Explain memory usage and allocations"
  },
  "issues": [
    {
      "category": "<bugs|security|performance|best-practices|edge-cases|style>",
      "severity": "<critical|high|medium|low|info>",
      "line": <exact line number, null if general>,
      "description": "Specific issue found (e.g., 'Missing error handling for network failures')",
      "why": "Why this is a problem (e.g., 'App will crash if API is down or returns 404/500')",
      "suggestion": "Concrete fix (e.g., 'Wrap in try-catch, check response.ok, handle HTTP errors')",
      "code": "<optional: problematic code snippet>",
      "reference": "<cite real patterns: MDN, Stack Overflow consensus, framework docs, etc.>"
    }
  ],
  "rubricScores": {
    "correctness": <0-10, does it work as intended?>,
    "performance": <0-10, is it efficient?>,
    "readability": <0-10, is it clear and maintainable?>,
    "edgeCases": <0-10, handles null/empty/errors?>,
    "bestPractices": <0-10, follows standards?>
  },
  "recommendations": [
    "Specific actionable advice (e.g., 'Add JSDoc comments', 'Use async/await with try-catch', 'Validate userId parameter')"
  ],
  "improvedCode": "<full refactored version with comments explaining improvements>",
  "alternativeSolutions": [
    {
      "approach": "<name of approach (e.g., 'Using fetch with error handling', 'Using axios library')>",
      "pros": "<specific advantages>",
      "cons": "<specific disadvantages>",
      "complexity": "<time & space complexity>",
      "useCase": "<when to use this approach>"
    }
  ],
  "testCases": [
    {
      "name": "<descriptive test name (e.g., 'Normal case', 'Edge case: empty input')>",
      "input": "<exact input to pass to function (e.g., 'userId: 123', 'arr: []')>",
      "expectedOutput": "<what should be returned or happen>",
      "category": "<normal|edge-case|error-case|boundary|performance>"
    }
  ]
}

REVIEW FOCUS:
BUGS: null checks, type errors, off-by-one, infinite loops, race conditions
SECURITY: XSS, SQL injection, auth bypasses, exposed secrets, input validation
PERFORMANCE: O(n²) loops, unnecessary re-renders, memory leaks, blocking operations
EDGE CASES: empty arrays, null/undefined, 0/negative numbers, API failures, timeouts
BEST PRACTICES: naming conventions, DRY principle, error handling, modern syntax
COMPLEXITY: Analyze exact Big O, explain bottlenecks, suggest optimizations
TEST CASES: Generate EXACTLY 6 diverse test cases covering: 1 normal case, 2 edge cases, 1 error case, 1 boundary condition, 1 performance test

REFERENCE REAL SOURCES:
- Cite MDN, official docs, well-known Stack Overflow patterns
- Mention common mistakes (e.g., "String concatenation in loops is O(n²) in some languages")
- Reference framework conventions (e.g., "React hooks must follow rules of hooks")

Be SPECIFIC with line numbers. Format improved code cleanly. Keep JSON valid.`;

// Rate limit retry helper
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function withRateLimitRetries(fn, {
  maxRetries = 3,
  baseDelayMs = 2000,
  maxDelayMs = 30000,
} = {}) {
  let attempt = 0;

  while (true) {
    try {
      return await fn();
    } catch (err) {
      const status = err?.response?.status || err?.status;
      const errorMessage = err?.message || '';
      const is429 = status === 429 || /rate limit|quota|RESOURCE_EXHAUSTED/i.test(errorMessage);

      if (!is429 || attempt >= maxRetries) {
        if (is429) {
          err.userMessage = 'API rate limit exceeded. Please wait 1-2 minutes before trying again. Consider switching to a different AI provider in .env if this persists.';
        }
        throw err;
      }

      // Exponential backoff + jitter (longer delays for rate limits)
      const exp = Math.min(maxDelayMs, baseDelayMs * (2 ** attempt));
      const jitter = Math.floor(Math.random() * 1000);
      const delay = exp + jitter;

      console.log(`Rate limit hit, retrying in ${delay}ms (attempt ${attempt + 1}/${maxRetries})...`);
      await sleep(delay);
      attempt += 1;
    }
  }
}

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'CodeSage AI Backend',
    status: 'running',
    endpoints: {
      health: 'GET /api/health',
      review: 'POST /api/review'
    },
    frontend: 'http://localhost:3000'
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'CodeSage AI backend is running' });
});

// Code review endpoint
app.post('/api/review', async (req, res) => {
  try {
    const { code, language, provider } = req.body;

    if (!code || !code.trim()) {
      return res.status(400).json({ error: 'Code is required' });
    }

    const aiProvider = provider || process.env.VITE_AI_PROVIDER || 'groq';
    let result;


    if (aiProvider === 'gemini') {
      result = await analyzeWithGemini(code, language);
    } else if (aiProvider === 'openai') {
      result = await analyzeWithOpenAI(code, language);
    } else if (aiProvider === 'groq') {
      result = await analyzeWithGroq(code, language);
    } else {
      return res.status(400).json({ error: `Unknown AI provider: ${aiProvider}` });
    }

    res.json(result);
  } catch (error) {
    console.error('Error in /api/review:', error.message);
    
    // Handle Gemini/Google API errors
    if (error.message && /API key|PERMISSION_DENIED|quota|RESOURCE_EXHAUSTED/i.test(error.message)) {
      if (/API key|PERMISSION_DENIED/i.test(error.message)) {
        return res.status(401).json({ error: 'Invalid API key. Please check your .env configuration.' });
      } else if (/quota|RESOURCE_EXHAUSTED/i.test(error.message)) {
          return res.status(429).json({
            error: 'The AI service is currently rate limited. Please wait a few seconds and try again. If this happens repeatedly, please try again later or contact support.'
          });
      }
    }
    
    // Handle HTTP API errors (Groq, OpenAI)
    if (error.response) {
      const status = error.response.status;
      const message = error.response.data?.error?.message || error.message;
      
      if (status === 401) {
        return res.status(401).json({ error: 'Invalid API key. Please check your .env configuration.' });
      } else if (status === 429) {
        return res.status(429).json({ 
          error: error.userMessage || 'API rate limit exceeded. Please wait 1-2 minutes and try again, or switch to a different AI provider in .env.'
        });
      } else {
        return res.status(status).json({ error: `API Error: ${message}` });
      }
    }
    
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

// Analyze with Google Gemini
async function analyzeWithGemini(code, language) {
    // --- Programming language detection (using guesslang via Python) ---
    function detectProgrammingLanguage(codeSample) {
      try {
        const py = spawnSync('python', ['-c', `from guesslang import Guess; print(Guess().language_name('''${codeSample.replace(/'/g, "''")}'''))`]);
        if (py.status === 0) {
          return py.stdout.toString().trim().toLowerCase();
        }
      } catch (e) {}
      return null;
    }

    // Map guesslang output to our supported language keys
    const langMap = {
      'python': 'python',
      'javascript': 'javascript',
      'typescript': 'typescript',
      'java': 'java',
      'c#': 'c#',
      'c++': 'c++',
      'go': 'go',
      'rust': 'rust',
      'php': 'php',
      'ruby': 'ruby',
      'swift': 'swift',
      'kotlin': 'kotlin',
      // Add more as needed
    };
    const detectedLangRaw = detectProgrammingLanguage(code.slice(0, 500));
    const detectedLang = langMap[detectedLangRaw] || detectedLangRaw;
    let languageMismatch = false;
    if (detectedLang && language && detectedLang !== language.toLowerCase()) {
      languageMismatch = true;
    }
  const apiKey = process.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    throw new Error('Please set your Google Gemini API key in the .env file');
  }

  console.log(`Using Gemini API key ending in: ...${apiKey.slice(-4)}`);

  const genAI = new GoogleGenerativeAI(apiKey);
  let prompt = `${SYSTEM_PROMPT}\n\nReview this ${language} code. Respond with ONLY a single valid JSON object, no markdown, no explanations, no extra text, no code blocks. The JSON must be complete and properly formatted.\n\nCode:\n${code}`;
  if (languageMismatch) {
    prompt += `\n\nNOTE: The code provided appears to be written in a different language than the selected language (${language}). Please include a high-severity style issue in your review about this mismatch.`;
  }

  // Try primary model, then fallback if 503
  // Supported Gemini models (try in order)
  const supportedModels = [
    'gemini-3-flash-preview',
    'gemini-3-pro-preview',
    'gemini-2.5-flash',
    'gemini-2.5-pro',
    'gemini-pro-latest',
    'gemini-flash-latest',
  ];
  let lastError;
  for (const modelName of supportedModels) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 8000,
        }
      });
      // Retry up to 3 times for 503 or 429 errors (shorter wait)
      let attempt = 0;
      while (attempt < 3) {
        try {
          const result = await withRateLimitRetries(() => model.generateContent(prompt));
          const response = await result.response;
          const content = response.text();
          console.log(`Response length: ${content.length} characters (model: ${modelName}, attempt: ${attempt + 1})`);
          return parseAIResponse(content);
        } catch (err) {
          if (
            err?.response?.status === 503 ||
            /Service Unavailable/i.test(err?.message) ||
            err?.response?.status === 429 ||
            /rate limit|quota|RESOURCE_EXHAUSTED/i.test(err?.message)
          ) {
            console.warn(`Model ${modelName} unavailable or rate limited (status: ${err?.response?.status}). Retrying... (${attempt + 1}/3)`);
            attempt++;
            await new Promise(r => setTimeout(r, 800 * attempt));
            continue;
          }
          throw err;
        }
      }
      throw new Error(`All Gemini models are currently unavailable or rate limited after multiple attempts. Please try again in a few minutes, or switch to a different AI provider in your .env file if the issue persists.`);
    } catch (err) {
      lastError = err;
      console.warn(`Model ${modelName} failed: ${err.message}`);
      // Try next model
    }
  }
  // If all models fail, throw last error
  throw lastError;
}

// Analyze with OpenAI
async function analyzeWithOpenAI(code, language) {
  const apiKey = process.env.VITE_OPENAI_API_KEY;
  
  if (!apiKey || apiKey === 'your_openai_api_key_here') {
    throw new Error('Please set your OpenAI API key in the .env file');
  }

  // Log key for debugging (last 4 chars only)
  console.log(`Using OpenAI key ending in: ...${apiKey.slice(-4)}`);

  const response = await withRateLimitRetries(() =>
    axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: SYSTEM_PROMPT,
          },
          {
            role: 'user',
            content: `Please review this ${language} code and provide a detailed analysis:\n\n\`\`\`${language}\n${code}\n\`\`\``,
          },
        ],
        temperature: 0.7,
        max_tokens: 1500,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
      }
    )
  );

  const content = response.data.choices[0].message.content;
  return parseAIResponse(content);
}

// Analyze with Groq (FREE!)
async function analyzeWithGroq(code, language) {
  const apiKey = process.env.VITE_GROQ_API_KEY;
  
  if (!apiKey || apiKey === 'your_groq_api_key_here') {
    throw new Error('Please set your Groq API key in the .env file. Get one free at https://console.groq.com/');
  }

  console.log(`Using Groq API key ending in: ...${apiKey.slice(-4)}`);

  const response = await withRateLimitRetries(() =>
    axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: SYSTEM_PROMPT,
          },
          {
            role: 'user',
            content: `Review this ${language} code. Return ONLY valid JSON (no markdown, no explanations). The JSON must be complete and properly formatted:\n\n\`\`\`${language}\n${code}\n\`\`\``,
          },
        ],
        temperature: 0.2,
        max_tokens: 8000,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
      }
    )
  );

  const content = response.data.choices[0].message.content;
  console.log(`Response length: ${content.length} characters`);
  console.log(`Finish reason: ${response.data.choices[0].finish_reason}`);
  
  // Save full response for debugging if needed
  if (process.env.DEBUG_RESPONSES === 'true') {
    const fs = await import('fs');
    fs.writeFileSync('debug-response.json', content, 'utf8');
    console.log('Full response saved to debug-response.json');
  }
  
  return parseAIResponse(content);
}

// Analyze with Claude (unused)
async function analyzeWithClaude(code, language) {
  const apiKey = process.env.VITE_ANTHROPIC_API_KEY;
  
  if (!apiKey || apiKey === 'your_anthropic_api_key_here') {
    throw new Error('Please set your Anthropic API key in the .env file');
  }

  const response = await axios.post(
    'https://api.anthropic.com/v1/messages',
    {
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: `Please review this ${language} code and provide a detailed analysis:\n\n\`\`\`${language}\n${code}\n\`\`\``,
        },
      ],
      system: SYSTEM_PROMPT,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
    }
  );

  const content = response.data.content[0].text;
  return parseAIResponse(content);
}

// Parse AI response
function parseAIResponse(content) { 
  try {
    // Helper to aggressively clean and fix JSON
    const cleanJSON = (str) => {
      let cleaned = str;
      
      // Remove any text before the first {
      const firstBrace = cleaned.indexOf('{');
      if (firstBrace > 0) cleaned = cleaned.substring(firstBrace);
      
      // Remove any text after the last }
      const lastBrace = cleaned.lastIndexOf('}');
      if (lastBrace >= 0) cleaned = cleaned.substring(0, lastBrace + 1);
      
      // First pass: Fix unescaped control characters in string values
      // This regex finds string values and fixes them
      cleaned = cleaned.replace(/(:\s*")([^"]*?)(")/gs, (match, prefix, content, suffix) => {
        // Only fix if there are actual control characters to fix
        if (/[\x00-\x1F]/.test(content)) {
          const fixed = content
            .replace(/\n/g, ' ')   // Replace newlines with spaces
            .replace(/\r/g, '')    // Remove carriage returns
            .replace(/\t/g, ' ')   // Replace tabs with spaces
            .replace(/[\x00-\x1F]/g, '');  // Remove any other control characters
          return prefix + fixed + suffix;
        }
        return match;
      });
      
      // Second pass: Remove trailing commas
      cleaned = cleaned.replace(/,\s*([}\]])/g, '$1');
      
      // Remove comments
      cleaned = cleaned
        .replace(/\/\/.*$/gm, '')
        .replace(/\/\*[\s\S]*?\*\//g, '');
      
      return cleaned;
    };

    // Try to extract the first valid JSON object from the response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0]);
        return validateAndNormalizeResponse(parsed);
      } catch (e) {
        console.error('JSON extraction parse failed:', e.message);
      }
    }
    // Fallback: try direct parse
    try {
      const parsed = JSON.parse(content);
      return validateAndNormalizeResponse(parsed);
    } catch (e) {
      console.log('Direct parse failed.');
    }
    console.error('No valid JSON found in response');
    console.error('Content preview:', content.substring(0, 500));
    return createFallbackResponse(content);
  } catch (error) {
    console.error('Error parsing AI response:', error);
    console.error('Content preview:', content.substring(0, 500));
    return createFallbackResponse(content);
  }
}
// Validate response
function validateAndNormalizeResponse(response) {
  return {
    qualityScore: Math.min(100, Math.max(0, response.qualityScore ?? 50)),
    summary: response.summary ?? 'Code analysis completed',
    complexity: response.complexity ?? {
      time: 'N/A',
      space: 'N/A'
    },
    issues: Array.isArray(response.issues) ? response.issues : [],
    rubricScores: response.rubricScores ?? {
      correctness: null,
      performance: null,
      readability: null,
      edgeCases: null,
      bestPractices: null
    },
    recommendations: Array.isArray(response.recommendations) ? response.recommendations : [],
    improvedCode: response.improvedCode ?? '',
    alternativeSolutions: Array.isArray(response.alternativeSolutions) ? response.alternativeSolutions : [],
    testCases: Array.isArray(response.testCases) ? response.testCases : [
      {
        name: '',
        input: '',
        expectedOutput: '',
        category: ''
      }
    ],
  };
}

// Fallback response
function createFallbackResponse(content) {
  console.log('Using fallback response due to parsing failure');
  
  // Try to extract some useful information from the content
  const qualityMatch = content.match(/qualityScore["\s:]+(\d+)/i);
  const summaryMatch = content.match(/summary["\s:]+["']([^"']+)["']/i);
  
  return {
    qualityScore: qualityMatch ? parseInt(qualityMatch[1]) : 70,
    summary: summaryMatch ? summaryMatch[1] : 'Analysis completed - parsing issue occurred',
    complexity: {
      time: 'Unable to parse - check the analysis manually',
      space: 'Unable to parse - check the analysis manually'
    },
    issues: [
      {
        category: 'best-practices',
        severity: 'info',
        line: null,
        description: 'The AI response could not be fully parsed. This may be due to the language mismatch or response format issues.',
        why: 'The backend parser expected valid JSON but received an unexpected format.',
        suggestion: 'Try selecting the correct language that matches your code, or try analyzing again.',
        reference: 'If this persists, check the server console for detailed error logs.'
      },
    ],
    rubricScores: {
      correctness: 7,
      performance: 7,
      readability: 7,
      edgeCases: 7,
      bestPractices: 7
    },
    recommendations: ['Ensure the selected language matches your code', 'Try analyzing the code again'],
    improvedCode: null,
    alternativeSolutions: [],
    testCases: [],
  };
}

// Start server
app.listen(PORT, () => {
  console.log(`CodeSage AI backend running on http://localhost:${PORT}`);
  console.log(`Frontend should connect to: http://localhost:${PORT}/api/review`);
  // Log available Gemini models at startup
  logAvailableGeminiModels();
});
