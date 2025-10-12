
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useApp } from '@/components/app-provider';
import { Sparkles, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { suggestIdentityAction } from '@/app/actions';

const initialAvatars = [
  'https://picsum.photos/seed/avatar1/100/100',
  'https://picsum.photos/seed/avatar2/100/100',
  'https://picsum.photos/seed/avatar3/100/100',
  'https://picsum.photos/seed/avatar4/100/100',
  'https://picsum.photos/seed/avatar5/100/100',
];

const formSchema = z.object({
  name: z.string().min(3, { message: 'Username must be at least 3 characters.' }).max(20, { message: 'Username must be 20 characters or less.'}),
  avatarUrl: z.string({ required_error: 'Please select an avatar.' }),
});

export default function WelcomePage() {
  const router = useRouter();
  const { setUser } = useApp();
  const [avatars, setAvatars] = useState(initialAvatars);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [browserLanguage, setBrowserLanguage] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined' && navigator.language) {
      setBrowserLanguage(navigator.language);
    }
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
    },
  });

  const watchedName = form.watch('name');

  const handleSuggestIdentity = async () => {
    setIsSuggesting(true);
    const result = await suggestIdentityAction({ language: browserLanguage });
    if (result.success) {
      const { username, avatarDataUri } = result.data;
      form.setValue('name', username);
      if (!avatars.includes(avatarDataUri)) {
        setAvatars(prev => [avatarDataUri, ...prev]);
      }
      form.setValue('avatarUrl', avatarDataUri);
    } else {
      console.error(result.error);
    }
    setIsSuggesting(false);
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    const temporaryUser = {
        id: `temp-user-${Date.now()}`,
        ...values
    };
    localStorage.setItem('whispernet-user', JSON.stringify(temporaryUser));
    setUser(temporaryUser);
    router.push('/');
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Create Your Anonymous Identity</CardTitle>
            <CardDescription>Choose a temporary username and avatar to enter WhisperNet. This is not permanent and only stored on your device.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Temporary Username</FormLabel>
                      <div className="flex gap-2">
                        <FormControl>
                          <Input placeholder="e.g., ShadowBlinker" {...field} />
                        </FormControl>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={handleSuggestIdentity}
                          disabled={isSuggesting}
                          className="px-3"
                          title="Suggest with AI"
                        >
                          {isSuggesting ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Sparkles className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="avatarUrl"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Choose Your Avatar</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          value={field.value}
                          className="flex flex-wrap gap-4"
                        >
                          {avatars.map((avatarSrc, index) => (
                            <FormItem key={index} className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value={avatarSrc} className="sr-only" />
                              </FormControl>
                              <FormLabel className="font-normal">
                                <Avatar className={`h-16 w-16 cursor-pointer ring-2 ring-transparent transition-all hover:ring-primary ${field.value === avatarSrc ? 'ring-primary' : ''}`}>
                                  <AvatarImage src={avatarSrc} alt={watchedName || `Avatar ${index + 1}`} />
                                  <AvatarFallback>{(watchedName || `A${index+1}`).charAt(0)}</AvatarFallback>
                                </Avatar>
                              </FormLabel>
                            </FormItem>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                  Enter WhisperNet
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
