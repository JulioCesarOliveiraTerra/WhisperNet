"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters.").max(50, "Name must be 50 characters or less."),
  description: z.string().min(10, "Description must be at least 10 characters.").max(200, "Description must be 200 characters or less."),
  guidelines: z.string().min(10, "Guidelines must be at least 10 characters."),
});

export function CreateGroupForm() {
    const { toast } = useToast();
    const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      guidelines: "1. Be respectful.\n2. No hate speech.\n3. Keep discussions relevant to the group topic.",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
        title: "Group Created!",
        description: `Your group "${values.name}" has been successfully created.`,
      });
    router.push('/');
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Group Details</CardTitle>
        <CardDescription>
          Define your new anonymous space. As the creator, you will be the secret admin.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Group Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Office Secrets" {...field} />
                  </FormControl>
                  <FormDescription>This is the public name of your group.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="What is this group about?"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                   <FormDescription>A brief description of your group's purpose.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="guidelines"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Community Guidelines</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Set the rules for your group..."
                      className="resize-y min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                   <FormDescription>These rules will be used by the AI to help moderate content.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">Create Group</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
