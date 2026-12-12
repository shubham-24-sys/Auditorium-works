// Vercel serverless function: lets AUDIT-AI use a real AI model on your own hosting.
// Setup: Vercel > Settings > Environment Variables > ANTHROPIC_API_KEY (never put the key in script.js).
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { messages = [], system = '' } = req.body || {};
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: process.env.MODEL || 'claude-sonnet-5-5', max_tokens: 700, system: String(system).slice(0, 8000), messages: messages.slice(-10) })
  });
  const d = await r.json();
  res.json({ text: (d.content || []).map(c => c.text || '').join('') });
}
