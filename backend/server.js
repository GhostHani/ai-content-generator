require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// POST /generate-content
// Body: { text: string }
// Response: { slogan: string, description: string }
app.post('/generate-content', async (req, res) => {
  const { text } = req.body;

  if (!text || text.trim() === '') {
    return res.status(400).json({ error: 'Le champ "text" est requis.' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Clé API Anthropic manquante. Vérifiez votre fichier .env' });
  }

  try {
    const { default: fetch } = await import('node-fetch');

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [
          {
            role: 'user',
            content: `Tu es un expert en copywriting et marketing. Pour le produit ou service suivant, génère un slogan accrocheur et une description marketing percutante.

Produit/Service : ${text}

Réponds UNIQUEMENT en JSON valide, sans markdown, sans backticks, exactement dans ce format :
{"slogan":"le slogan ici","description":"la description ici"}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return res.status(response.status).json({
        error: `Erreur API Anthropic : ${errorData.error?.message || response.statusText}`,
      });
    }

    const data = await response.json();
    const rawText = data.content.map((b) => b.text || '').join('');

    let parsed;
    try {
      const clean = rawText.replace(/```json|```/g, '').trim();
      parsed = JSON.parse(clean);
    } catch {
      return res.status(500).json({ error: "Impossible d'analyser la réponse de l'IA." });
    }

    if (!parsed.slogan || !parsed.description) {
      return res.status(500).json({ error: 'Réponse IA incomplète (slogan ou description manquant).' });
    }

    return res.json({ slogan: parsed.slogan, description: parsed.description });
  } catch (err) {
    console.error('Erreur serveur :', err);
    return res.status(500).json({ error: `Erreur serveur : ${err.message}` });
  }
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});
