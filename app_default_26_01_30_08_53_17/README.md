# ImagineAI - Professional AI Image Generator

ImagineAI is a Midjourney-inspired image generation platform built with Next.js and Tailwind CSS. It leverages GPT-4 for "Prompt Engineering" to enhance raw user inputs and DALL-E 3 for high-fidelity image generation.

## Features

- **Prompt Enhancement**: Converts simple phrases like "ocean sunset" into detailed, professional-grade artistic prompts using GPT-4.
- **DALL-E 3 Integration**: Generates crystal-clear 1024x1024 HD images.
- **Dynamic Gallery**: Automatically saves your generations to LocalStorage for persistent viewing.
- **Download/Share**: Easily download generated images or view them in high resolution.
- **Responsive UI**: Fully mobile-responsive interface with dark mode and glass-morphism aesthetics.

## Prerequisites

- Node.js 18.x or later
- OpenAI API Key (with access to DALL-E 3 and GPT-4)

## Installation

1. Clone the repository or extract the files.
2. Install dependencies:
    `npm install`

3. Set up environment variables:
    Create a file named `.env.local` in the root directory and add your OpenAI API Key:
    `OPENAI_API_KEY=your_actual_key_here`

4. Start the development server:
    `npm run dev`

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `pages/api/enhance-prompt.js`: Handler for GPT-4 prompt refinement.
- `pages/api/generate-image.js`: Handler for DALL-E 3 image generation.
- `components/`: Reusable UI components (Header, PromptInput, ImageCard).
- `utils/openai.js`: Instance configuration for the OpenAI SDK.
- `styles/globals.css`: Tailwind configuration and custom animation styles.

## Troubleshooting

- **Rate Limits**: If you receive a 429 error, ensures your OpenAI account has sufficient credits and your API key has access to the DALL-E 3 and GPT-4 models.
- **Image Expiration**: DALL-E 3 URLs provided by OpenAI are temporary (typically 1 hour). The Gallery uses these URLs. For a production environment, you should integrate AWS S3 or Cloudinary to store these images permanently.
- **Environment Variables**: Always ensure `.env.local` is in your `.gitignore` to prevent leaking keys.
