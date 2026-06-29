const fromEl = document.getElementById('fromLang');
const toEl = document.getElementById('toLang');
const sourceEl = document.getElementById('sourceText');
const resultEl = document.getElementById('result');
const translateBtn = document.getElementById('translateBtn');
const copyBtn = document.getElementById('copyBtn');
const speakBtn = document.getElementById('speakBtn');
const statusEl = document.getElementById('status');

const LANGS = [
  ['auto', 'Auto Detect'],
  ['en', 'English'],
  ['es', 'Spanish'],
  ['fr', 'French'],
  ['de', 'German'],
  ['zh-Hans', 'Chinese (Simplified)'],
  ['zh-Hant', 'Chinese (Traditional)'],
  ['ja', 'Japanese'],
  ['ko', 'Korean'],
  ['ru', 'Russian'],
  ['ar', 'Arabic'],
  ['hi', 'Hindi'],
  ['pt', 'Portuguese'],
  ['it', 'Italian'],
  ['nl', 'Dutch']
];

function populate() {
  LANGS.forEach(([code, name]) => {
    const o1 = document.createElement('option');
    o1.value = code === 'auto' ? '' : code;
    o1.textContent = name + (code === 'auto' ? '' : ` (${code})`);
    fromEl.appendChild(o1);

    const o2 = document.createElement('option');
    o2.value = code === 'auto' ? 'en' : code;
    o2.textContent = name + (code === 'auto' ? '' : ` (${code})`);
    toEl.appendChild(o2);
  });
  // default target
  toEl.value = 'en';
}

async function translate() {
  const text = sourceEl.value.trim();
  if (!text) return;
  translateBtn.disabled = true;
  statusEl.textContent = 'Translating...';

  try {
    const payload = { text, from: fromEl.value || undefined, to: toEl.value };
    const res = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error((data && data.error) ? JSON.stringify(data.error) : 'API error');
    resultEl.value = data.translatedText || '';
    statusEl.textContent = 'Done';
  } catch (err) {
    console.error(err);
    statusEl.textContent = 'Error: ' + (err.message || err);
  } finally {
    translateBtn.disabled = false;
  }
}

copyBtn.addEventListener('click', async () => {
  if (!resultEl.value) return;
  try {
    await navigator.clipboard.writeText(resultEl.value);
    statusEl.textContent = 'Copied to clipboard';
  } catch (e) {
    statusEl.textContent = 'Copy failed';
  }
});

speakBtn.addEventListener('click', () => {
  const text = resultEl.value;
  if (!text) return;
  if ('speechSynthesis' in window) {
    const ut = new SpeechSynthesisUtterance(text);
    ut.lang = toEl.value || 'en';
    window.speechSynthesis.speak(ut);
  } else {
    statusEl.textContent = 'Speech not supported in this browser';
  }
});

translateBtn.addEventListener('click', translate);
populate();
