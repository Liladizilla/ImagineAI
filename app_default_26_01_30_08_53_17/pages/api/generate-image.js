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
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: prompt,
      n: 1,
      size: "1024x1024",
      quality: "hd",
    });

    const imageUrl = response.data[0].url;
    return res.status(200).json({ imageUrl });
  } catch (error) {
    console.error('Generation Error:', error);
    return res.status(500).json({ 
      error: 'Failed to generate image', 
      details: error.response?.data?.error?.message || error.message 
    });
  }
}
