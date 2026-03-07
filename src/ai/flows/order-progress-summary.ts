'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating a concise AI-driven summary of a production order's current status.
 *
 * - orderProgressSummary - A function that orchestrates the summary generation process.
 * - OrderProgressSummaryInput - The input type for the orderProgressSummary function.
 * - OrderProgressSummaryOutput - The return type for the orderProgressSummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const OrderProgressSummaryInputSchema = z.object({
  orderId: z.string().describe('The unique identifier of the production order.'),
  clientName: z.string().describe('The name of the client associated with the order.'),
  creationDate: z.string().describe('The creation date of the order in a string format parseable by new Date().'),
  currentStage: z.string().describe('The current production stage of the order.'),
  totalPairs: z.number().describe('The total number of pairs in the order.'),
  sizes: z.record(z.string(), z.number()).describe('An object detailing the quantity of pairs for each shoe size.'),
});
export type OrderProgressSummaryInput = z.infer<typeof OrderProgressSummaryInputSchema>;

const OrderProgressSummaryOutputSchema = z.object({
  summary: z.string().describe('A brief AI-generated summary of the order status.'),
});
export type OrderProgressSummaryOutput = z.infer<typeof OrderProgressSummaryOutputSchema>;

// Internal schema for the prompt, after pre-processing some input fields.
const PromptInputSchema = z.object({
  orderId: z.string(),
  clientName: z.string(),
  daysAgo: z.string(), // e.g., "hace 5 días" or "hoy"
  currentStage: z.string(),
  totalPairs: z.number(),
  mainSizes: z.string(), // e.g., "35, 39, 40" or "ninguna"
});

const orderProgressSummaryPrompt = ai.definePrompt({
  name: 'orderProgressSummaryPrompt',
  input: { schema: PromptInputSchema },
  output: { schema: OrderProgressSummaryOutputSchema },
  prompt: `Genera un resumen conciso del estado de la orden.\n\n  Información de la orden:\n  ID de Orden: {{{orderId}}}\n  Cliente: {{{clientName}}}\n  Fecha de Creación: {{{daysAgo}}}\n  Etapa Actual: {{{currentStage}}}\n  Total de Pares: {{{totalPairs}}}\n  Tallas Principales con Pares: {{{mainSizes}}}\n\n  El resumen debe ser una frase similar al siguiente ejemplo: 'La Orden #ORD123 para el Cliente X fue creada hace Y días, actualmente está en la etapa de [Etapa Actual] con Z pares en producción. Las tallas principales son [Tallas Principales].'\n  `,
});

export async function orderProgressSummary(input: OrderProgressSummaryInput): Promise<OrderProgressSummaryOutput> {
  return orderProgressSummaryFlow(input);
}

const orderProgressSummaryFlow = ai.defineFlow(
  {
    name: 'orderProgressSummaryFlow',
    inputSchema: OrderProgressSummaryInputSchema,
    outputSchema: OrderProgressSummaryOutputSchema,
  },
  async (input) => {
    // Calculate 'daysAgo'
    const creationDateMs = new Date(input.creationDate).getTime();
    const nowMs = new Date().getTime();
    const diffDays = Math.ceil(Math.abs(nowMs - creationDateMs) / (1000 * 60 * 60 * 24));
    const daysAgo = diffDays === 0 ? 'hoy' : `hace ${diffDays} día${diffDays === 1 ? '' : 's'}`;

    // Extract and format 'mainSizes'
    const activeSizes = Object.entries(input.sizes)
      .filter(([, quantity]) => quantity > 0)
      .map(([size]) => size);
    const mainSizes = activeSizes.length > 0 ? activeSizes.join(', ') : 'ninguna';

    const { output } = await orderProgressSummaryPrompt({
      orderId: input.orderId,
      clientName: input.clientName,
      daysAgo: daysAgo,
      currentStage: input.currentStage,
      totalPairs: input.totalPairs,
      mainSizes: mainSizes,
    });

    if (!output) {
        throw new Error('AI failed to generate summary.');
    }
    return output;
  }
);
