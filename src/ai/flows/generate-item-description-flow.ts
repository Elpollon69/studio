'use server';
/**
 * @fileOverview This file provides an AI tool to generate compelling and structured descriptions for clothing items.
 *
 * - generateItemDescription - A function that orchestrates the description generation process.
 * - GenerateItemDescriptionInput - The input type for the generateItemDescription function.
 * - GenerateItemDescriptionOutput - The return type for the generateItemDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateItemDescriptionInputSchema = z.object({
  clothingType: z.string().describe('The type of clothing item (e.g., "dress", "t-shirt", "jeans").'),
  brand: z.string().optional().describe('The brand of the clothing item, if applicable.'),
  color: z.string().describe('The color or pattern of the clothing item.'),
  material: z.string().describe('The material composition of the clothing item (e.g., "cotton", "polyester blend").'),
  condition: z.string().describe('The condition of the item (e.g., "new with tags", "excellent used condition", "good condition").'),
  size: z.string().describe('The size of the clothing item (e.g., "M", "L", "US 8", "EU 40").'),
  keywords: z.string().optional().describe('Comma-separated keywords describing the style or features (e.g., "vintage, elegant, comfortable").'),
  purpose: z.enum(['sale', 'donation']).describe('The purpose of the listing, either "sale" or "donation".'),
});
export type GenerateItemDescriptionInput = z.infer<typeof GenerateItemDescriptionInputSchema>;

const GenerateItemDescriptionOutputSchema = z.object({
  description: z.string().describe('A compelling and structured description for the clothing item.'),
});
export type GenerateItemDescriptionOutput = z.infer<typeof GenerateItemDescriptionOutputSchema>;

export async function generateItemDescription(input: GenerateItemDescriptionInput): Promise<GenerateItemDescriptionOutput> {
  return generateItemDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateItemDescriptionPrompt',
  input: {schema: GenerateItemDescriptionInputSchema},
  output: {schema: GenerateItemDescriptionOutputSchema},
  prompt: `You are an expert fashion copywriter and content creator. Your task is to generate a compelling and well-structured description for a clothing item, suitable for a {{purpose}} listing. The description should highlight its appeal and key features, and clearly state its condition.

Use the following details:
Clothing Type: {{{clothingType}}}
Brand: {{{brand}}}
Color: {{{color}}}
Material: {{{material}}}
Condition: {{{condition}}}
Size: {{{size}}}
Keywords: {{{keywords}}}
Purpose: {{{purpose}}}

Craft a description that is engaging, easy to read, and structured into clear paragraphs or bullet points. Include a catchy title. Focus on making the item sound appealing for its stated purpose. If the purpose is 'donation', emphasize its potential to bring joy or utility to a new owner. If the purpose is 'sale', highlight its value and style.`,
});

const generateItemDescriptionFlow = ai.defineFlow(
  {
    name: 'generateItemDescriptionFlow',
    inputSchema: GenerateItemDescriptionInputSchema,
    outputSchema: GenerateItemDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate item description.');
    }
    return output;
  }
);
