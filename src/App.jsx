
import React, { useState } from 'react';
import CodeInput from './CodeInput';
import ReviewResults from './ReviewResults';
import { analyzeCode } from './api.js';


function App() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [reviewResults, setReviewResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [provider, setProvider] = useState('gemini');


  const handleReview = async (codeToReview, selectedLanguage) => {
    setIsLoading(true);
    setError(null);
    setReviewResults(null);

    // Timeout after 60 seconds if no response
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('The AI provider is taking too long to respond. This may be due to rate limits, server overload, or network issues. Please try again later or switch providers.')), 60000)
    );

    try {
      const results = await Promise.race([
        analyzeCode(codeToReview, selectedLanguage, provider),
        timeoutPromise
      ]);
      setReviewResults(results);
    } catch (err) {
      setError(err.message || 'An error occurred during code analysis');
      console.error('Error analyzing code:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setCode('');
    setReviewResults(null);
    setError(null);
  };


  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>
            CodeSage AI
          </h1>
          <p className="tagline">Welcome users! Enjoy your new personal code review assistant.</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {/* Provider Switch UI */}
          <div className="provider-switch">
            <label htmlFor="provider-select"><strong>AI Provider:</strong></label>
            <select
              id="provider-select"
              value={provider}
              onChange={e => setProvider(e.target.value)}
              disabled={isLoading}
              style={{ marginLeft: '0.5em', marginBottom: '1em' }}
            >
              <option value="gemini">Gemini</option>
              <option value="openai">OpenAI</option>
              <option value="groq">Groq</option>
            </select>
          </div>

          <CodeInput
            code={code}
            setCode={setCode}
            language={language}
            setLanguage={setLanguage}
            onReview={handleReview}
            onClear={handleClear}
            isLoading={isLoading}
          />

          {error && (
            <div className="error-message">
              <strong>Error:</strong> {error}
            </div>
          )}

          {isLoading && (
            <div className="loading-indicator">
              <div className="spinner"></div>
              <p>Analyzing your code with AI...</p>
            </div>
          )}

          {reviewResults && !isLoading && (
            <ReviewResults results={reviewResults} language={language} />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>Powered by {provider.charAt(0).toUpperCase() + provider.slice(1)} • Built with React</p>
      </footer>
    </div>
  );
}

export default App;
