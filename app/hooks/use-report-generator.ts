import { useState, useCallback } from 'react';
import type { ReportFormData } from '~/types';
import { generateReport, describeImage } from '~/services/gemini';

function fileToBase64(file: File): Promise<{ data: string; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(',')[1];
      resolve({ data: base64, mimeType: file.type });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export type GeneratorStatus = 'idle' | 'processing-images' | 'generating' | 'done' | 'error';

export function useReportGenerator() {
  const [status, setStatus] = useState<GeneratorStatus>('idle');
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(async (data: ReportFormData) => {
    setStatus('processing-images');
    setContent('');
    setError(null);

    try {
      const imageDescriptions: string[] = [];

      if (data.images.length > 0) {
        for (const file of data.images) {
          const { data: base64, mimeType } = await fileToBase64(file);
          const desc = await describeImage(base64, mimeType);
          imageDescriptions.push(desc);
        }
      }

      setStatus('generating');

      await generateReport(
        data.title,
        data.date,
        data.participants,
        data.highlights,
        imageDescriptions,
        (chunk) => setContent((prev) => prev + chunk)
      );

      setStatus('done');
    } catch (err) {
      console.error('Report generation failed:', err);
      setError(err instanceof Error ? err.message : 'Generation failed. Check your API key.');
      setStatus('error');
    }
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setContent('');
    setError(null);
  }, []);

  return { status, content, error, generate, reset };
}
