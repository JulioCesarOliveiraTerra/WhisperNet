"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Send, Timer } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { addPost } from "@/lib/data";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  content: z.string().min(1, "Post cannot be empty.").max(1000, "Post cannot exceed 1000 characters."),
  expiresIn: z.string(),
});

interface CreatePostFormProps {
    groupId: string;
}

export function CreatePostForm({ groupId }: CreatePostFormProps) {
  const { toast } = useToast();
  const router = useRouter();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: "",
      expiresIn: "never",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    addPost(groupId, { content: values.content, expiresIn: values.expiresIn });
    form.reset();
    toast({
        title: "Posted Anonymously",
        description: "Your post has been added to the group.",
    });
    // This is a temp solution to refresh the post list.
    // In a real app, you would likely use a state management library.
    router.refresh();
  }

  return (
    <Card>
      <CardContent className="p-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea
                      placeholder="Share your anonymous thought..."
                      className="resize-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 text-base"
                      rows={3}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-between items-center">
               <FormField
                control={form.control}
                name="expiresIn"
                render={({ field }) => (
                    <FormItem>
                         <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger className="w-auto border-0 text-muted-foreground">
                                    <Timer className="h-4 w-4 mr-2" />
                                    <SelectValue placeholder="Expires..." />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="never">Never expires</SelectItem>
                                <SelectItem value="1h">in 1 hour</SelectItem>
                                <SelectItem value="24h">in 24 hours</SelectItem>
                                <SelectItem value="7d">in 7 days</SelectItem>
                            </SelectContent>
                        </Select>
                    </FormItem>
                )}
                />
              <Button type="submit" size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Send className="h-4 w-4 mr-2"/>
                Post Anonymously
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
