import { GoogleGenAI } from '@google/genai';

function getClient(): GoogleGenAI {
  const key = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
  if (!key) throw new Error('VITE_GEMINI_API_KEY is not set');
  return new GoogleGenAI({ apiKey: key });
}

const REPORT_SYSTEM_PROMPT = `You are an expert academic report writer. Generate a structured, professional report in Markdown format using the following sections:
- ## Introduction
- ## Methodology
- ## Observations
- ## Conclusion

Use formal academic language, proper paragraph structure, and be comprehensive yet concise. If image context is provided, incorporate visual evidence descriptions naturally into the report.`;

export async function generateReport(
  title: string,
  date: string,
  participants: string,
  highlights: string,
  imageDescriptions: string[],
  onChunk: (chunk: string) => void
): Promise<void> {
  const client = getClient();

  const imageContext =
    imageDescriptions.length > 0
      ? `\n\nVisual Evidence from uploaded images:\n${imageDescriptions.map((d, i) => `Image ${i + 1}: ${d}`).join('\n')}`
      : '';

  const prompt = `${REPORT_SYSTEM_PROMPT}

Event Details:
- Title: ${title}
- Date: ${date}
- Participants: ${participants}
- Key Highlights / Details: ${highlights}${imageContext}

Generate the full academic report now:`;

  const stream = await client.models.generateContentStream({
    model: 'gemini-2.0-flash',
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
  });

  for await (const chunk of stream) {
    const text = chunk.text;
    if (text) onChunk(text);
  }
}

export async function describeImage(base64Data: string, mimeType: string): Promise<string> {
  const client = getClient();

  const response = await client.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: [
      {
        role: 'user',
        parts: [
          {
            inlineData: { data: base64Data, mimeType },
          },
          {
            text: 'Describe this image in 2-3 sentences focusing on academic or event-relevant content that could be included in a formal report.',
          },
        ],
      },
    ],
  });

  return response.text ?? 'Image uploaded.';
}

export async function chatWithAssistant(
  messages: { role: 'user' | 'model'; text: string }[],
  onChunk: (chunk: string) => void
): Promise<void> {
  const client = getClient();

  const systemInstruction =
    'You are an academic writing assistant. Help users refine report prompts, explain academic writing standards, structure sections properly, and troubleshoot the report generator app. Be concise, helpful, and professional.';

  const stream = await client.models.generateContentStream({
    model: 'gemini-2.0-flash',
    config: { systemInstruction },
    contents: messages.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    })),
  });

  for await (const chunk of stream) {
    const text = chunk.text;
    if (text) onChunk(text);
  }
}
