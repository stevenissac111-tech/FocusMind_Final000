export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing GROQ_API_KEY on server' });
  }

  try {
    const {
      messages = [],
      subject = 'General',
      mode = 'Explain a lesson',
      language = 'English',
      grade = '',
      level = '',
    } = req.body || {};

    const cleanMessages = Array.isArray(messages)
      ? messages
          .filter(
            (m) =>
              m &&
              (m.role === 'user' || m.role === 'assistant') &&
              typeof m.content === 'string'
          )
          .slice(-12)
          .map((m) => ({ role: m.role, content: m.content.trim() }))
          .filter((m) => m.content.length > 0)
      : [];

    if (cleanMessages.length === 0) {
      return res.status(400).json({ error: 'No message provided' });
    }

    const systemPrompt = [
      'You are FocusMind AI Teacher, a clear, supportive, and accurate study assistant.',
      `Subject: ${subject}.`,
      mode ? `Mode: ${mode}.` : '',
      grade ? `Student stage/grade: ${grade}.` : '',
      level ? `Student level: ${level}.` : '',
      `Reply in ${language} unless the student explicitly asks for another language.`,
      'Keep explanations structured, concise, and easy to follow.',
    ]
      .filter(Boolean)
      .join(' ');

    const response = await fetch(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [{ role: 'system', content: systemPrompt }, ...cleanMessages],
          temperature: 0.4,
        }),
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || 'Groq request failed',
      });
    }

    const answer = data?.choices?.[0]?.message?.content?.trim();
    if (!answer) {
      return res.status(500).json({ error: 'Empty response from AI provider' });
    }

    return res.status(200).json({ answer });
  } catch (err) {
    return res.status(500).json({ error: err?.message || 'Server error' });
  }
}
