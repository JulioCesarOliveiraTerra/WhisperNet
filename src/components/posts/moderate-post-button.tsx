'use client';
import { useState } from 'react';
import { Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { moderatePostAction } from '@/app/actions';
import { Post } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Badge } from '../ui/badge';

interface ModeratePostButtonProps {
  post: Post;
  communityGuidelines: string;
}

export function ModeratePostButton({ post, communityGuidelines }: ModeratePostButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ isFlagged: boolean; reason: string } | null>(null);
  const { toast } = useToast();

  const handleModeration = async () => {
    setIsLoading(true);
    setResult(null);
    const response = await moderatePostAction({
      postContent: post.content,
      communityGuidelines,
    });
    setIsLoading(false);
    if (response.success && response.data) {
      setResult(response.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not run moderation check.',
      });
    }
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      setResult(null);
    }
  };

  const handleDeletePost = () => {
    handleOpenChange(false);
    toast({
        title: 'Post Deleted',
        description: 'The post has been removed from the group.',
    });
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm">
          <Shield className="h-4 w-4 mr-2" />
          Moderate
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Content Moderation</DialogTitle>
          <DialogDescription>
            Use the AI-powered tool to check if this post violates community guidelines.
          </DialogDescription>
        </DialogHeader>
        <div className="my-4 p-4 border rounded-md bg-muted/50">
            <p className="text-sm text-muted-foreground">Post Content:</p>
            <p className="italic">"{post.content}"</p>
        </div>
        {!result && (
          <Button onClick={handleModeration} disabled={isLoading}>
            {isLoading ? 'Analyzing...' : 'Analyze with AI'}
          </Button>
        )}
        {result && (
            <div>
            {result.isFlagged ? (
                <Alert variant="destructive">
                    <AlertTitle className="flex items-center gap-2">
                        <Shield className="h-4 w-4" />
                        Content Flagged
                    </AlertTitle>
                    <AlertDescription>
                        <p className="font-semibold mt-2">Reason:</p>
                        <p>{result.reason}</p>
                    </AlertDescription>
                </Alert>
            ) : (
                <Alert>
                     <AlertTitle className="flex items-center gap-2">
                        <Shield className="h-4 w-4" />
                        No Violations Detected
                    </AlertTitle>
                    <AlertDescription>
                        The AI did not find any violations of the community guidelines.
                    </AlertDescription>
                </Alert>
            )}
            </div>
        )}
        <DialogFooter className="mt-4">
            <DialogClose asChild>
                <Button variant="outline">Close</Button>
            </DialogClose>
            {result?.isFlagged && (
                <Button variant="destructive" onClick={handleDeletePost}>Delete Post</Button>
            )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
