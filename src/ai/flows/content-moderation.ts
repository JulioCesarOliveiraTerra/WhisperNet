'use server';

/**
 * @fileOverview An AI-powered content moderation tool for anonymous group admins.
 *
 * - moderateContent - A function that flags posts violating community guidelines.
 * - ModerateContentInput - The input type for the moderateContent function.
 * - ModerateContentOutput - The return type for the moderateContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ModerateContentInputSchema = z.object({
  postContent: z
    .string()
    .describe('The content of the post to be moderated.'),
  communityGuidelines: z
    .string()
    .describe('The community guidelines to be followed.'),
});
export type ModerateContentInput = z.infer<typeof ModerateContentInputSchema>;

const ModerateContentOutputSchema = z.object({
  isFlagged: z
    .boolean()
    .describe(
      'Whether the post is flagged for violating community guidelines.'
    ),
  reason: z
    .string()
    .describe('The reason for flagging the post, if applicable.'),
});
export type ModerateContentOutput = z.infer<typeof ModerateContentOutputSchema>;

export async function moderateContent(
  input: ModerateContentInput
): Promise<ModerateContentOutput> {
  return moderateContentFlow(input);
}

const moderateContentPrompt = ai.definePrompt({
  name: 'moderateContentPrompt',
  input: {schema: ModerateContentInputSchema},
  output: {schema: ModerateContentOutputSchema},
  prompt: `You are an AI-powered content moderation tool for an anonymous social network.

You will receive a post and the community guidelines for the group.
Your job is to determine whether the post violates the community guidelines.

Community Guidelines: {{{communityGuidelines}}}

Post Content: {{{postContent}}}

Based on the above information, determine if the post violates the community guidelines and set the isFlagged output field accordingly. If the post is flagged, provide a reason in the reason field. Otherwise the reason field should be empty.

Considerations:
* Focus on maintaining a safe and respectful environment.
* Be mindful of the need to protect the anonymity of users.
* Ensure content moderation aligns with community values.
`,
});

const moderateContentFlow = ai.defineFlow(
  {
    name: 'moderateContentFlow',
    inputSchema: ModerateContentInputSchema,
    outputSchema: ModerateContentOutputSchema,
  },
  async input => {
    const {output} = await moderateContentPrompt(input);
    return output!;
  }
);
