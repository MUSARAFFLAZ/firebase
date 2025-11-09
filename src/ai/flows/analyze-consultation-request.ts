'use server';

/**
 * @fileOverview Analyzes consultation request forms to provide a summary of the client's business needs and context.
 *
 * - analyzeConsultationRequest - A function that analyzes the consultation request.
 * - AnalyzeConsultationRequestInput - The input type for the analyzeConsultationRequest function.
 * - AnalyzeConsultationRequestOutput - The return type for the analyzeConsultationRequest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeConsultationRequestInputSchema = z.object({
  companyName: z.string().describe('The name of the company requesting a consultation.'),
  contactInformation: z.string().describe('Contact information of the requester (e.g., email, phone number).'),
  businessNeeds: z.string().describe('A detailed description of the business needs and challenges.'),
});
export type AnalyzeConsultationRequestInput = z.infer<typeof AnalyzeConsultationRequestInputSchema>;

const AnalyzeConsultationRequestOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the client’s business needs and context.'),
});
export type AnalyzeConsultationRequestOutput = z.infer<typeof AnalyzeConsultationRequestOutputSchema>;

export async function analyzeConsultationRequest(input: AnalyzeConsultationRequestInput): Promise<AnalyzeConsultationRequestOutput> {
  return analyzeConsultationRequestFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeConsultationRequestPrompt',
  input: {schema: AnalyzeConsultationRequestInputSchema},
  output: {schema: AnalyzeConsultationRequestOutputSchema},
  prompt: `You are an AI assistant tasked with analyzing consultation request forms.
  Your goal is to provide a concise summary of the client's business needs and context to aid the consultation representative.

  Company Name: {{{companyName}}}
  Contact Information: {{{contactInformation}}}
  Business Needs: {{{businessNeeds}}}

  Please provide a summary that highlights the key business needs, challenges, and any specific requirements mentioned in the request.
  Focus on extracting the essential information that will help the representative tailor the consultation to the client's specific requirements.
  Format the output as a single paragraph.
  `,
});

const analyzeConsultationRequestFlow = ai.defineFlow(
  {
    name: 'analyzeConsultationRequestFlow',
    inputSchema: AnalyzeConsultationRequestInputSchema,
    outputSchema: AnalyzeConsultationRequestOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
