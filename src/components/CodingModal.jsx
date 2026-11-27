import React, { useState, useEffect } from 'react';
import {
  X,
  Play,
  Send,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Code2,
  Eye,
  EyeOff,
  Terminal,
} from 'lucide-react';

export function CodingModal({
  problem,
  onClose,
  onRun,
  onSubmit,
  currentStudent,
  requireSignedIn,
}) {
  const [language, setLanguage] = useState(problem?.languages?.[0] || 'Python');
  const [code, setCode] = useState('');
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    if (!problem) return;
    const defaultLang = problem.defaultLanguage || problem.languages[0];
    setLanguage(defaultLang);
    setCode(problem.savedByLang?.[defaultLang] || problem.starterCode?.[defaultLang] || '');
    setResult(null);
    setErrorMsg('');
    setShowSolution(false);
  }, [problem]);

  if (!problem) return null;

  function handleLanguageChange(nextLang) {
    setLanguage(nextLang);
    setCode(problem.savedByLang?.[nextLang] || problem.starterCode?.[nextLang] || '');
    setResult(null);
    setErrorMsg('');
  }

  function handleResetCode() {
    setCode(problem.starterCode?.[language] || '');
    setResult(null);
    setErrorMsg('');
  }

  function handleEditorKeyDown(e) {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.target;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = `${code.slice(0, start)}  ${code.slice(end)}`;
      setCode(updated);
      requestAnimationFrame(() => {
        target.selectionStart = start + 2;
        target.selectionEnd = start + 2;
      });
    }
  }

  async function handleRun() {
    setRunning(true);
    setErrorMsg('');
    try {
      const res = await onRun(problem.id, { language, code });
      setResult(res);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setRunning(false);
    }
  }

  async function handleSubmit() {
    if (!requireSignedIn(() => {})) return;
    setSubmitting(true);
    setErrorMsg('');
    try {
      const res = await onSubmit(problem.id, { language, code });
      setResult(res);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const refSolution = problem.solutionCode?.[language] || '';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="coding-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="coding-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="badge badge-indigo">
              <Code2 size={13} /> {problem.topic}
            </span>
            <span
              className={`badge ${
                problem.difficulty === 'Easy'
                  ? 'badge-emerald'
                  : problem.difficulty === 'Hard'
                    ? 'badge-coral'
                    : 'badge-amber'
              }`}
            >
              {problem.difficulty}
            </span>
            <h3 style={{ margin: 0, fontSize: '1.12rem', fontWeight: 800 }}>{problem.title}</h3>
            {problem.solved && (
              <span className="badge badge-emerald">
                <CheckCircle2 size={12} /> Solved
              </span>
            )}
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onClose} title="Close coding workspace">
            <X size={18} />
          </button>
        </div>

        <div className="coding-workspace-grid">
          {/* LEFT PANE: PROBLEM DESCRIPTION */}
          <div className="coding-problem-pane">
            <h4 className="coding-pane-heading">Problem Statement</h4>
            <p className="card-desc" style={{ lineHeight: 1.65, color: 'var(--ink)' }}>
              {problem.description}
            </p>

            <div className="coding-spec-box">
              {problem.constraints && (
                <div>
                  <strong>Constraints</strong>
                  <p>{problem.constraints}</p>
                </div>
              )}
              {problem.hint && (
                <div>
                  <strong>Hint</strong>
                  <p>{problem.hint}</p>
                </div>
              )}
            </div>

            <h4 className="coding-pane-heading" style={{ marginTop: 16 }}>
              Sample Test Cases ({problem.testCount} total tests evaluated)
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {problem.examples.map((ex, idx) => (
                <div key={idx} className="coding-example-card">
                  <div className="coding-example-label">Example {idx + 1}</div>
                  <div className="coding-example-io">
                    <div>
                      <span>Input</span>
                      <pre>{ex.input}</pre>
                    </div>
                    <div>
                      <span>Expected Output</span>
                      <pre>{ex.expected}</pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {refSolution && (
              <div style={{ marginTop: 16 }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setShowSolution((s) => !s)}
                >
                  {showSolution ? <EyeOff size={14} /> : <Eye size={14} />}
                  {showSolution ? 'Hide Reference Solution' : `Show ${language} Reference Solution`}
                </button>
                {showSolution && (
                  <pre className="coding-ref-solution">{refSolution}</pre>
                )}
              </div>
            )}
          </div>

          {/* RIGHT PANE: EDITOR + OUTPUT CONSOLE */}
          <div className="coding-editor-pane">
            <div className="coding-toolbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
                  Language
                </label>
                <select
                  className="coding-lang-select"
                  value={language}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                >
                  {problem.languages.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={handleResetCode}
                  title="Reset to starter code"
                >
                  <RotateCcw size={14} /> Reset
                </button>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleRun}
                  disabled={running || submitting}
                >
                  <Play size={14} /> {running ? 'Running...' : 'Run Tests'}
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={handleSubmit}
                  disabled={running || submitting}
                >
                  <Send size={14} />{' '}
                  {submitting
                    ? 'Submitting...'
                    : currentStudent
                      ? 'Submit Solution'
                      : 'Sign in to Submit'}
                </button>
              </div>
            </div>

            <textarea
              className="code-editor-textarea"
              spellCheck={false}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleEditorKeyDown}
              placeholder={`Write your ${language} solution here (reads stdin, writes stdout)...`}
            />

            {/* CONSOLE / TEST RESULTS */}
            <div className="coding-console">
              <div className="coding-console-header">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Terminal size={14} /> Test Execution Console
                </span>
                {result && !result.compileError && (
                  <span
                    className={`badge ${result.allPassed ? 'badge-emerald' : 'badge-amber'}`}
                  >
                    {result.allPassed
                      ? `All ${result.passedCount}/${result.totalCount} Passed`
                      : `Passed ${result.passedCount}/${result.totalCount}`}
                  </span>
                )}
              </div>

              {errorMsg && <div className="error-banner">{errorMsg}</div>}

              {!result && !errorMsg && (
                <p className="card-desc" style={{ margin: 0, fontSize: '0.82rem' }}>
                  Click <strong>Run Tests</strong> to compile &amp; test your {language} solution
                  against all {problem.testCount} hidden + sample test cases, or{' '}
                  <strong>Submit Solution</strong> to save your pass to Daily Progress.
                </p>
              )}

              {result?.compileError && (
                <pre className="coding-compile-error">{result.compileError}</pre>
              )}

              {result && !result.compileError && (
                <div className="coding-results-list">
                  {result.results.map((tc) => (
                    <div
                      key={tc.index}
                      className={`coding-result-row ${tc.passed ? 'passed' : 'failed'}`}
                    >
                      <div className="coding-result-top">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
                          {tc.passed ? (
                            <CheckCircle2 size={14} color="#059669" />
                          ) : (
                            <XCircle size={14} color="#dc2626" />
                          )}
                          Test Case #{tc.index}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                          {tc.ms} ms
                        </span>
                      </div>
                      <div className="coding-result-grid">
                        <div>
                          <span>Input</span>
                          <pre>{tc.input}</pre>
                        </div>
                        <div>
                          <span>Expected</span>
                          <pre>{tc.expected}</pre>
                        </div>
                        <div>
                          <span>Your Output</span>
                          <pre>{tc.actual || '(empty)'}</pre>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
