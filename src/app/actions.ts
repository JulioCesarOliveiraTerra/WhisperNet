'use server';

import { moderateContent, ModerateContentInput } from "@/ai/flows/content-moderation";

export async function moderatePostAction(input: ModerateContentInput) {
    try {
        const result = await moderateContent(input);
        return { success: true, data: result };
    } catch (error) {
        console.error("Error moderating content:", error);
        return { success: false, error: "Failed to moderate content." };
    }
}
