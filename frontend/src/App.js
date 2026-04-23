import { useState } from 'react';
import './App.css';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleGenerate() {
    if (!text.trim()) {
      setError('Veuillez décrire votre produit ou service.');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Le proxy CRA redirige vers http://localhost:3001
      const response = await fetch('/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erreur inconnue du serveur.');
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleGenerate();
    }
  }

  const now = new Date().toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="page">
      <main className="container">

        {/* En-tête */}
        <header className="header">
          <div className="header-badge">✦ Propulsé par Claude</div>
          <h1 className="title">Générateur de contenu</h1>
          <p className="subtitle">
            Décrivez votre produit ou service — l'IA génère un slogan accrocheur et une description marketing.
          </p>
        </header>

        {/* Formulaire */}
        <section className="card input-card">
          <label className="input-label" htmlFor="product-input">
            Votre produit ou service
          </label>
          <textarea
            id="product-input"
            className={`textarea ${error && !text.trim() ? 'textarea--error' : ''}`}
            value={text}
            onChange={(e) => { setText(e.target.value); setError(''); }}
            onKeyDown={handleKeyDown}
            placeholder="Ex : une application mobile de méditation pour les professionnels stressés, avec des sessions de 5 minutes..."
            rows={4}
          />
          <p className="input-hint">Conseil : Ctrl+Entrée pour générer rapidement</p>

          <button
            className="btn-generate"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner" aria-hidden="true" />
                Génération en cours…
              </>
            ) : (
              <>
                <span className="btn-icon" aria-hidden="true">✦</span>
                Générer le contenu
              </>
            )}
          </button>
        </section>

        {/* Erreur */}
        {error && (
          <div className="error-box" role="alert">
            <span className="error-icon">⚠</span>
            {error}
          </div>
        )}

        {/* Résultat */}
        {result && (
          <section className="card result-card" aria-live="polite">

            <div className="result-block slogan-block">
              <span className="result-tag tag-slogan">Slogan</span>
              <p className="slogan-text">{result.slogan}</p>
            </div>

            <div className="result-divider" />

            <div className="result-block description-block">
              <span className="result-tag tag-description">Description</span>
              <p className="description-text">{result.description}</p>
            </div>

            <div className="result-footer">
              <div className="powered-by">
                <span className="dot" aria-hidden="true" />
                Généré par Claude Sonnet
              </div>
              <span className="generated-at">{now}</span>
            </div>

          </section>
        )}

      </main>
    </div>
  );
}
