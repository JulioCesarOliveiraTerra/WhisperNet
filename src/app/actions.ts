'use server';

import { moderateContent, type ModerateContentInput, type ModerateContentOutput } from "@/ai/flows/content-moderation";
import { suggestIdentity, type SuggestIdentityInput, type SuggestIdentityOutput } from "@/ai/flows/identity-suggestion";

type ActionResult<T> = { success: true; data: T } | { success: false; error: string };

export async function moderatePostAction(input: ModerateContentInput): Promise<ActionResult<ModerateContentOutput>> {
  try {
    const output = await moderateContent(input);
    return { success: true, data: output };
  } catch (e: any) {
    console.error(e);
    return { success: false, error: e.message || 'An unknown error occurred.' };
  }
}

export async function suggestIdentityAction(input: SuggestIdentityInput): Promise<ActionResult<SuggestIdentityOutput>> {
  try {
    const output = await suggestIdentity(input);
    return { success: true, data: output };
  } catch (e: any) {
    console.error(e);
    return { success: false, error: e.message || 'An unknown error occurred.' };
  }
}
