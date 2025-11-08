import React, { useState } from 'react';
import { Search, CheckCircle, XCircle, AlertCircle, Loader2, ExternalLink } from 'lucide-react';

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(to bottom right, #eff6ff, #e0e7ff)',
    padding: '1rem',
  },
  maxWidth: {
    maxWidth: '56rem',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
    paddingTop: '2rem',
  },
  title: {
    fontSize: '3rem',
    fontWeight: 'bold',
    color: '#312e81',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1.125rem',
    color: '#4b5563',
  },
  subtext: {
    fontSize: '0.875rem',
    color: '#6b7280',
    marginTop: '0.5rem',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '1rem',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    padding: '2rem',
    marginBottom: '1.5rem',
  },
  label: {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '0.5rem',
  },
  textarea: {
    width: '100%',
    padding: '1rem',
    border: '2px solid #d1d5db',
    borderRadius: '0.5rem',
    resize: 'none',
    fontSize: '1rem',
    outline: 'none',
  },
  textareaFocus: {
    borderColor: '#4f46e5',
  },
  button: {
    width: '100%',
    backgroundColor: '#4f46e5',
    color: 'white',
    fontWeight: '600',
    padding: '1rem',
    borderRadius: '0.5rem',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    transition: 'background-color 0.2s',
  },
  buttonHover: {
    backgroundColor: '#4338ca',
  },
  buttonDisabled: {
    backgroundColor: '#9ca3af',
    cursor: 'not-allowed',
  },
  error: {
    marginTop: '1rem',
    padding: '1rem',
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: '0.5rem',
    color: '#991b1b',
  },
  verdictCard: {
    border: '2px solid',
    borderRadius: '0.75rem',
    padding: '1.5rem',
    marginBottom: '1.5rem',
  },
  verdictTrue: {
    backgroundColor: '#f0fdf4',
    borderColor: '#bbf7d0',
  },
  verdictFalse: {
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
  },
  verdictUnclear: {
    backgroundColor: '#fefce8',
    borderColor: '#fde047',
  },
  verdictHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '1rem',
  },
  verdictTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#1f2937',
    textTransform: 'capitalize',
  },
  confidence: {
    fontSize: '0.875rem',
    color: '#4b5563',
  },
  summary: {
    color: '#374151',
    lineHeight: '1.625',
  },
  sourcesTitle: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  sourceCard: {
    border: '2px solid #e5e7eb',
    borderRadius: '0.5rem',
    padding: '1rem',
    marginBottom: '0.75rem',
    transition: 'border-color 0.2s',
  },
  sourceCardHover: {
    borderColor: '#c7d2fe',
  },
  sourceTitle: {
    fontWeight: '600',
    color: '#4f46e5',
    marginBottom: '0.25rem',
  },
  sourceSnippet: {
    fontSize: '0.875rem',
    color: '#4b5563',
    marginBottom: '0.5rem',
  },
  sourceUrl: {
    fontSize: '0.75rem',
    color: '#3b82f6',
    textDecoration: 'none',
  },
  timestamp: {
    fontSize: '0.75rem',
    color: '#6b7280',
    marginTop: '1.5rem',
    textAlign: 'center',
  },
  footer: {
    marginTop: '2rem',
    textAlign: 'center',
    fontSize: '0.875rem',
    color: '#4b5563',
  },
};

export default function HakikishaAI() {
  const [claim, setClaim] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [hoveredButton, setHoveredButton] = useState(false);
  const [hoveredSource, setHoveredSource] = useState(null);

  const checkFact = async () => {
    if (!claim.trim()) {
      setError('Please enter a claim to fact-check');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ claim }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response from backend");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Failed to fact-check the claim. Please ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const getVerdictIcon = (verdict) => {
    switch(verdict) {
      case 'true':
        return <CheckCircle size={48} color="#22c55e" />;
      case 'false':
        return <XCircle size={48} color="#ef4444" />;
      default:
        return <AlertCircle size={48} color="#eab308" />;
    }
  };

  const getVerdictStyle = (verdict) => {
    switch(verdict) {
      case 'true':
        return { ...styles.verdictCard, ...styles.verdictTrue };
      case 'false':
        return { ...styles.verdictCard, ...styles.verdictFalse };
      default:
        return { ...styles.verdictCard, ...styles.verdictUnclear };
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.maxWidth}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>HAKIKISHA AI</h1>
          <p style={styles.subtitle}>AI-Powered Fact-Checking System</p>
          <p style={styles.subtext}>Using open-source web search and LLM technology</p>
        </div>

        {/* Main Card */}
        <div style={styles.card}>
          {/* Input Section */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={styles.label}>Enter a claim to fact-check:</label>
            <textarea
              value={claim}
              onChange={(e) => setClaim(e.target.value)}
              placeholder="E.g., 'Coffee reduces the risk of type 2 diabetes'"
              style={styles.textarea}
              rows="4"
              disabled={loading}
            />
          </div>

          {/* Action Button */}
          <button
            onClick={checkFact}
            disabled={loading || !claim.trim()}
            style={{
              ...styles.button,
              ...(hoveredButton && !loading && claim.trim() ? styles.buttonHover : {}),
              ...(loading || !claim.trim() ? styles.buttonDisabled : {}),
            }}
            onMouseEnter={() => setHoveredButton(true)}
            onMouseLeave={() => setHoveredButton(false)}
          >
            {loading ? (
              <>
                <Loader2 size={20} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                Fact-Checking...
              </>
            ) : (
              <>
                <Search size={20} />
                Check Fact
              </>
            )}
          </button>

          {/* Error Message */}
          {error && <div style={styles.error}>{error}</div>}
        </div>

        {/* Results Section */}
        {result && (
          <div style={styles.card}>
            {/* Verdict */}
            <div style={getVerdictStyle(result.verdict)}>
              <div style={styles.verdictHeader}>
                {getVerdictIcon(result.verdict)}
                <div>
                  <h2 style={styles.verdictTitle}>{result.verdict}</h2>
                  <p style={styles.confidence}>Confidence: {result.confidence}%</p>
                </div>
              </div>
              <p style={styles.summary}>{result.summary}</p>
            </div>

            {/* Sources */}
            <div>
              <h3 style={styles.sourcesTitle}>
                <ExternalLink size={20} />
                Sources
              </h3>
              <div>
                {result.sources.map((source, index) => (
                  <div
                    key={index}
                    style={{
                      ...styles.sourceCard,
                      ...(hoveredSource === index ? styles.sourceCardHover : {}),
                    }}
                    onMouseEnter={() => setHoveredSource(index)}
                    onMouseLeave={() => setHoveredSource(null)}
                  >
                    <h4 style={styles.sourceTitle}>{source.title}</h4>
                    <p style={styles.sourceSnippet}>{source.snippet}</p>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.sourceUrl}
                    >
                      {source.url}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Timestamp */}
            <p style={styles.timestamp}>Checked on: {result.timestamp}</p>
          </div>
        )}

        {/* Info Footer */}
        <div style={styles.footer}>
          <p>Connected to backend API with web search + Ollama LLM</p>
        </div>
      </div>

      {/* Add spinning animation */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}