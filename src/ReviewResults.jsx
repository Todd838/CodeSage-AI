import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const SEVERITY_ICONS = {
  critical: '',
  high: '',
  medium: '',
  low: '',
  info: '',
};

const CATEGORY_ICONS = {
  bugs: '',
  security: '',
  performance: '',
  'best-practices': '',
  maintainability: '',
  style: '',
  'edge-cases': '',
};

function ReviewResults({ results, language }) {
  const getScoreColor = (score) => {
    if (score >= 80) return 'score-excellent';
    if (score >= 60) return 'score-good';
    if (score >= 40) return 'score-fair';
    return 'score-poor';
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Needs Improvement';
    return 'Poor';
  };

  // Group issues by category
  const groupedIssues = results.issues?.reduce((acc, issue) => {
    const category = issue.category || 'other';
    if (!acc[category]) acc[category] = [];
    acc[category].push(issue);
    return acc;
  }, {}) || {};

  return (
    <div className="review-results">
      <div className="results-header">
        <h2>Review Results</h2>
      </div>

      {/* Quality Score */}
      <div className="quality-score-card">
        <div className="score-circle-container">
          <div className={`score-circle ${getScoreColor(results.qualityScore)}`}>
            <span className="score-value">{results.qualityScore}</span>
            <span className="score-max">/100</span>
          </div>
          <div className="score-label">{getScoreLabel(results.qualityScore)}</div>
        </div>
        <div className="score-summary">
          <h3>Code Quality Score</h3>
          <p>{results.summary || 'Analysis complete'}</p>
        </div>
      </div>

      {/* Complexity Analysis */}
      {results.complexity && (
        <div className="complexity-section">
          <h3>Complexity Analysis</h3>
          <div className="complexity-grid">
            <div className="complexity-card">
              <div className="complexity-label">Time Complexity</div>
              <div className="complexity-value">{results.complexity.time}</div>
            </div>
            <div className="complexity-card">
              <div className="complexity-label">Space Complexity</div>
              <div className="complexity-value">{results.complexity.space}</div>
            </div>
          </div>
        </div>
      )}

      {/* Rubric Scores */}
      {results.rubricScores && (
        <div className="rubric-section">
          <h3>Interview Rubric Scores</h3>
          <div className="rubric-grid">
            <div className="rubric-item">
              <span className="rubric-label">Correctness</span>
              <div className="rubric-bar-container">
                <div className="rubric-bar" style={{ width: `${results.rubricScores.correctness * 10}%` }}></div>
              </div>
              <span className="rubric-score">{results.rubricScores.correctness}/10</span>
            </div>
            <div className="rubric-item">
              <span className="rubric-label">Performance</span>
              <div className="rubric-bar-container">
                <div className="rubric-bar" style={{ width: `${results.rubricScores.performance * 10}%` }}></div>
              </div>
              <span className="rubric-score">{results.rubricScores.performance}/10</span>
            </div>
            <div className="rubric-item">
              <span className="rubric-label">Readability</span>
              <div className="rubric-bar-container">
                <div className="rubric-bar" style={{ width: `${results.rubricScores.readability * 10}%` }}></div>
              </div>
              <span className="rubric-score">{results.rubricScores.readability}/10</span>
            </div>
            <div className="rubric-item">
              <span className="rubric-label">Edge Cases</span>
              <div className="rubric-bar-container">
                <div className="rubric-bar" style={{ width: `${results.rubricScores.edgeCases * 10}%` }}></div>
              </div>
              <span className="rubric-score">{results.rubricScores.edgeCases}/10</span>
            </div>
            <div className="rubric-item">
              <span className="rubric-label">Best Practices</span>
              <div className="rubric-bar-container">
                <div className="rubric-bar" style={{ width: `${results.rubricScores.bestPractices * 10}%` }}></div>
              </div>
              <span className="rubric-score">{results.rubricScores.bestPractices}/10</span>
            </div>
          </div>
        </div>
      )}

      {/* Issues by Category */}
      {Object.keys(groupedIssues).length > 0 ? (
        <div className="issues-section">
          <h3>Identified Issues</h3>
          {Object.entries(groupedIssues).map(([category, issues]) => (
            <div key={category} className="issue-category">
              <h4 className="category-header">
                <span className="category-icon">{CATEGORY_ICONS[category] || ''}</span>
                {category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')}
                <span className="issue-count">{issues.length}</span>
              </h4>
              <div className="issue-list">
                {issues.map((issue, idx) => (
                  <div key={idx} className={`issue-item severity-${issue.severity || 'medium'}`}>
                    <div className="issue-header">
                      <span className="severity-badge">
                        {SEVERITY_ICONS[issue.severity || 'medium']}
                        {issue.severity || 'medium'}
                      </span>
                      {issue.line && <span className="line-number">Line {issue.line}</span>}
                    </div>
                    <div className="issue-content">
                      <p className="issue-description"><strong>Issue:</strong> {issue.description}</p>
                      {issue.why && (
                        <div className="issue-why">
                          <strong>Why this matters:</strong> {issue.why}
                        </div>
                      )}
                      {issue.suggestion && (
                        <div className="issue-suggestion">
                          <strong>Fix:</strong> {issue.suggestion}
                        </div>
                      )}
                      {issue.reference && (
                        <div className="issue-reference">
                          <strong>Reference:</strong>{' '}
                          {/^https?:\/\//.test(issue.reference) ? (
                            <a href={issue.reference} target="_blank" rel="noopener noreferrer" style={{ color: '#8b5cf6', textDecoration: 'underline', fontSize: '0.85em' }}>
                              {issue.reference}
                            </a>
                          ) : (
                            <span style={{ fontSize: '0.85em', color: '#d4d4d4' }}>{issue.reference}</span>
                          )}
                        </div>
                      )}
                      {issue.code && (
                        <div className="issue-code">
                          <SyntaxHighlighter
                            language={language}
                            style={vscDarkPlus}
                            customStyle={{
                              margin: 0,
                              borderRadius: '4px',
                              fontSize: '0.85em',
                            }}
                          >
                            {issue.code}
                          </SyntaxHighlighter>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-issues">
          <p>No major issues found! Your code looks good.</p>
        </div>
      )}

      {/* Recommendations */}
      {results.recommendations && results.recommendations.length > 0 && (
        <div className="recommendations-section">
          <h3>Recommendations</h3>
          <ul className="recommendations-list">
            {results.recommendations.map((rec, idx) => (
              <li key={idx}>{rec}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Improved Code (if provided) */}
      {results.improvedCode && (
        <div className="improved-code-section">
          <h3 style={{ color: '#fff', fontSize: '1rem', marginBottom: '1rem' }}>Suggested Improvements</h3>
          <SyntaxHighlighter
            language={language}
            style={vscDarkPlus}
            showLineNumbers
            customStyle={{
              borderRadius: '8px',
              padding: '1.5rem',
              lineHeight: '1.8',
              fontSize: '0.85rem',
              background: '#1e1e1e',
              marginTop: '0.5rem',
            }}
            lineNumberStyle={{
              minWidth: '3em',
              paddingRight: '1em',
              color: '#6e7681',
              fontSize: '0.85rem',
            }}
          >
            {results.improvedCode}
          </SyntaxHighlighter>
        </div>
      )}

      {/* Alternative Solutions */}
      {results.alternativeSolutions && results.alternativeSolutions.length > 0 && (
        <div className="alternatives-section">
          <h3>Alternative Approaches</h3>
          {results.alternativeSolutions.map((alt, idx) => (
            <div key={idx} className="alternative-card">
              <h4>{alt.approach}</h4>
              <div className="alternative-details">
                <div className="alternative-item">
                  <strong>Pros:</strong> {alt.pros}
                </div>
                <div className="alternative-item">
                  <strong>Cons:</strong> {alt.cons}
                </div>
                <div className="alternative-item">
                  <strong>Complexity:</strong> {alt.complexity}
                </div>
                {alt.useCase && (
                  <div className="alternative-item">
                    <strong>When to use:</strong> {alt.useCase}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Test Cases */}
      {results.testCases && results.testCases.length > 0 && (
        <div className="test-cases-section">
          <h3>Generated Test Cases</h3>
          <p className="test-cases-intro">Test your code with these diverse scenarios:</p>
          <div className="test-cases-grid">
            {results.testCases.map((test, idx) => (
              <div key={idx} className={`test-case-card test-${test.category || 'normal'}`}>
                <div className="test-case-header">
                  <span className="test-case-number">Test {idx + 1}</span>
                  <span className="test-case-category">{test.category || 'normal'}</span>
                </div>
                <h4 className="test-case-name">{test.name}</h4>
                <div className="test-case-details">
                  <div className="test-case-item">
                    <strong>Input:</strong>
                    <code className="test-value">{test.input}</code>
                  </div>
                  <div className="test-case-item">
                    <strong>Expected Output:</strong>
                    <code className="test-value">{test.expectedOutput}</code>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ReviewResults;
