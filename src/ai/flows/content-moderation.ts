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
      'Whether the post is flagged for violating community guidelines or contains a person\'s name.'
    ),
  reason: z
    .string()
    .describe('The reason for flagging the post, if applicable.'),
  modifiedContent: z
    .string()
    .optional()
    .describe('The suggested content modification if a person\'s name was found. The name should be replaced with "a certain person" or similar anonymous wording.'),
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

Your first job is to check if the post contains any person's name. If it does, you must replace the name with an anonymous phrase like "a certain person", "someone", etc. and return the modified content in the 'modifiedContent' field. In this case, 'isFlagged' should be true and the reason should explain that a name was redacted to protect privacy. For example, if the post is "Joice is a very mean person", the modifiedContent should be "A certain person is very mean".

If no names are found, then your second job is to determine whether the post violates the community guidelines for the group.

Community Guidelines: {{{communityGuidelines}}}

Post Content: {{{postContent}}}

Based on the above instructions, determine if the post should be flagged. If the post is flagged (either for containing a name or for violating guidelines), provide a reason. The 'modifiedContent' field should only be populated if a name was redacted.

Considerations:
* The primary goal is to prevent personal attacks and protect user anonymity.
* Focus on maintaining a safe and respectful environment.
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
