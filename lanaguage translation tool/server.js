const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.post('/api/translate', async (req, res) => {
  const { text, from, to } = req.body;
  if (!text) return res.status(400).json({ error: 'text is required' });
  if (!process.env.TRANSLATOR_KEY) return res.status(500).json({ error: 'TRANSLATOR_KEY not configured' });

  try {
    const params = new URLSearchParams({ 'api-version': '3.0' });
    if (from) params.append('from', from);
    if (to) params.append('to', to);

    const endpoint = `https://api.cognitive.microsofttranslator.com/translate?${params.toString()}`;
    const headers = {
      'Ocp-Apim-Subscription-Key': process.env.TRANSLATOR_KEY,
      'Ocp-Apim-Subscription-Region': process.env.TRANSLATOR_REGION || '',
      'Content-Type': 'application/json'
    };

    const body = [{ Text: text }];
    const apiRes = await axios.post(endpoint, body, { headers });
    const translations = apiRes.data[0] && apiRes.data[0].translations ? apiRes.data[0].translations : [];
    const translatedText = translations.map(t => t.text).join(' ');
    res.json({ translatedText, raw: apiRes.data });
  } catch (err) {
    console.error(err?.response?.data || err.message);
    res.status(500).json({ error: err?.response?.data || err.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server listening on http://localhost:${port}`));
