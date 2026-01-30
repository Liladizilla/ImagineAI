import { openai } from '../../utils/openai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a professional Midjourney Prompt Engineer. Your job is to take a simple user description and transform it into a highly detailed, artistic, and descriptive prompt. Include lighting details, camera lens info, artistic styles (e.g., synthwave, hyper-realistic, oil painting), and resolution parameters. Keep the output concise but descriptive. Output ONLY the enhanced prompt text."
        },
        {
          role: "user",
          content: `Enhance this prompt: ${prompt}`
        }
      ],
      temperature: 0.7,
    });

    const enhancedPrompt = response.choices[0].message.content;
    return res.status(200).json({ enhancedPrompt });
  } catch (error) {
    console.error('Enhancement Error:', error);
    return res.status(500).json({ error: 'Failed to enhance prompt', details: error.message });
  }
}
