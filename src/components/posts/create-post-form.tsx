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
import { Image as ImageIcon, Send, Timer, X } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import React, { useRef, useState } from "react";
import Image from 'next/image';

const formSchema = z.object({
  content: z.string().min(1, "Post cannot be empty.").max(1000, "Post cannot exceed 1000 characters."),
  expiresIn: z.string(),
  imageUrl: z.string().optional(),
});

interface CreatePostFormProps {
    onPostCreated: (data: z.infer<typeof formSchema>) => void;
}

export function CreatePostForm({ onPostCreated }: CreatePostFormProps) {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: "",
      expiresIn: "never",
      imageUrl: "",
    },
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setImagePreview(dataUrl);
        form.setValue("imageUrl", dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    form.setValue("imageUrl", "");
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    onPostCreated(values);
    form.reset();
    removeImage();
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

            {imagePreview && (
              <div className="relative w-full aspect-video rounded-md overflow-hidden">
                <Image src={imagePreview} alt="Image preview" layout="fill" objectFit="cover" />
                <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={removeImage}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
            
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageChange}
                        className="hidden"
                        accept="image/*"
                    />
                    <Button variant="ghost" size="icon" type="button" onClick={() => fileInputRef.current?.click()}>
                        <ImageIcon className="h-5 w-5 text-muted-foreground" />
                    </Button>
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
                </div>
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
