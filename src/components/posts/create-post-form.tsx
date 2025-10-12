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
import { Send } from "lucide-react";

const formSchema = z.object({
  content: z.string().min(1, "Post cannot be empty.").max(1000, "Post cannot exceed 1000 characters."),
});

export function CreatePostForm() {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    form.reset();
    toast({
        title: "Posted Anonymously",
        description: "Your post has been added to the group.",
    });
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
            <div className="flex justify-end">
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
