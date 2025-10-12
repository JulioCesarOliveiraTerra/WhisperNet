'use server';
/**
 * @fileOverview An AI-powered identity suggestion tool.
 *
 * - suggestIdentity - A function that suggests a username and generates an avatar.
 * - SuggestIdentityInput - The input type for the suggestIdentity function.
 * - SuggestIdentityOutput - The return type for the suggestIdentity function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

const SuggestIdentityInputSchema = z.object({
  language: z.string().describe('The language for the username, e.g., "en-US", "pt-BR".'),
});
export type SuggestIdentityInput = z.infer<typeof SuggestIdentityInputSchema>;

const SuggestIdentityOutputSchema = z.object({
  username: z.string().describe('A creative and anonymous username.'),
  avatarDataUri: z.string().describe('A data URI for a generated avatar image.'),
});
export type SuggestIdentityOutput = z.infer<typeof SuggestIdentityOutputSchema>;

export async function suggestIdentity(input: SuggestIdentityInput): Promise<SuggestIdentityOutput> {
  return suggestIdentityFlow(input);
}

const usernamePrompt = ai.definePrompt({
  name: 'suggestUsernamePrompt',
  input: { schema: z.object({ language: z.string() }) },
  output: { schema: z.object({
    username: z.string().describe('A creative, anonymous, 2-word username in the given language (e.g., "Corvo Noturno", "Silent Walker"). Should be between 3 and 20 characters total.'),
    avatarPrompt: z.string().describe('A simple, SFW, 2-4 word DALL-E prompt to generate a cool, abstract, or symbolic avatar that matches the username theme (e.g., "minimalist raven icon", "glowing footprint logo").'),
  }) },
  prompt: `You are an AI assistant for an anonymous social network called WhisperNet.
  Your task is to generate a single creative, anonymous username and a corresponding avatar prompt.
  The theme is mystery, secrets, and anonymity.
  The language for the username must be based on the provided code: {{{language}}}.
  The avatar prompt should be in English.`,
});

const suggestIdentityFlow = ai.defineFlow(
  {
    name: 'suggestIdentityFlow',
    inputSchema: SuggestIdentityInputSchema,
    outputSchema: SuggestIdentityOutputSchema,
  },
  async ({ language }) => {
    const { output: suggestion } = await usernamePrompt({ language });

    if (!suggestion) {
      throw new Error('Failed to generate username and avatar prompt.');
    }
    
    const { username, avatarPrompt } = suggestion;

    const { media } = await ai.generate({
        model: googleAI.model('googleai/imagen-4.0-fast-generate-001'),
        prompt: `A 100x100 avatar for a social media profile. ${avatarPrompt}. Simple background.`,
    });

    if (!media || !media.url) {
        throw new Error('Failed to generate avatar image.');
    }

    return {
      username,
      avatarDataUri: media.url,
    };
  }
);
