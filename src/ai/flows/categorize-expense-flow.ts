'use server';
/**
 * @fileOverview An AI agent for categorizing expenses based on descriptions and notes.
 *
 * - categorizeExpense - A function that handles the expense categorization process.
 * - CategorizeExpenseInput - The input type for the categorizeExpense function.
 * - CategorizeExpenseOutput - The return type for the categorizeExpense function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeExpenseInputSchema = z.object({
  description: z.string().describe('The description of the expense.'),
  notes: z.string().optional().describe('Additional notes about the expense.'),
});
export type CategorizeExpenseInput = z.infer<typeof CategorizeExpenseInputSchema>;

const CategorizeExpenseOutputSchema = z.object({
  category: z.enum([
    'Transport',
    'Labor',
    'Electricity',
    'Maintenance',
    'Supplies',
    'Rent',
    'Utilities',
    'Office Supplies',
    'Salaries',
    'Other',
  ]).describe('The suggested category for the expense.'),
});
export type CategorizeExpenseOutput = z.infer<typeof CategorizeExpenseOutputSchema>;

export async function categorizeExpense(input: CategorizeExpenseInput): Promise<CategorizeExpenseOutput> {
  return categorizeExpenseFlow(input);
}

const categorizeExpensePrompt = ai.definePrompt({
  name: 'categorizeExpensePrompt',
  input: {schema: CategorizeExpenseInputSchema},
  output: {schema: CategorizeExpenseOutputSchema},
  prompt: `You are an AI assistant specialized in financial expense categorization.
Based on the following expense description and notes, suggest the most appropriate category from the list of available categories.
Your response MUST be a JSON object conforming to the CategorizeExpenseOutputSchema.

Available Categories for selection: Transport, Labor, Electricity, Maintenance, Supplies, Rent, Utilities, Office Supplies, Salaries, Other.

Expense Description: {{{description}}}
Notes: {{{notes}}}`,
});

const categorizeExpenseFlow = ai.defineFlow(
  {
    name: 'categorizeExpenseFlow',
    inputSchema: CategorizeExpenseInputSchema,
    outputSchema: CategorizeExpenseOutputSchema,
  },
  async (input) => {
    const {output} = await categorizeExpensePrompt(input);
    if (!output) {
      throw new Error('Failed to categorize expense: No output received from AI.');
    }
    return output;
  }
);
