'use server';

import { analyzeConsultationRequest, AnalyzeConsultationRequestInput, AnalyzeConsultationRequestOutput } from '@/ai/flows/analyze-consultation-request';

interface ActionResult {
  success: boolean;
  analysis?: AnalyzeConsultationRequestOutput;
  error?: string;
}

export async function handleConsultationRequest(
  input: AnalyzeConsultationRequestInput
): Promise<ActionResult> {
  try {
    const analysis = await analyzeConsultationRequest(input);
    return { success: true, analysis };
  } catch (error) {
    console.error("Error analyzing consultation request:", error);
    // In a real application, you would have more robust error handling and logging.
    return { success: false, error: 'Failed to process request due to a server error.' };
  }
}
