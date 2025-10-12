'use client';

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { Post } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { generateColor } from "@/lib/utils";
import { Heart, Timer } from "lucide-react";
import { Button } from "../ui/button";
import { useState, useEffect } from "react";
import { formatDistanceToNow, parseISO } from 'date-fns';
import Image from "next/image";

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
}

export function PostCard({ post, onLike }: PostCardProps) {
  const authorColor = generateColor(post.authorId);
  const [timeAgo, setTimeAgo] = useState(() => formatDistanceToNow(parseISO(post.createdAt), { addSuffix: true }));

  useEffect(() => {
    const interval = setInterval(() => {
        setTimeAgo(formatDistanceToNow(parseISO(post.createdAt), { addSuffix: true }));
    }, 60000); // Update every minute
    return () => clearInterval(interval);
  }, [post.createdAt]);

  const handleLike = () => {
    onLike(post.id);
  }

  return (
    <Card className="overflow-hidden">
      {post.imageUrl && (
        <div className="w-full aspect-video relative">
            <Image src={post.imageUrl} alt="Post image" fill objectFit="cover" />
        </div>
      )}
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <Avatar className="w-8 h-8 border-2" style={{ borderColor: authorColor }}>
            <AvatarFallback style={{ backgroundColor: authorColor }} className="text-white text-xs font-bold">
              A
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">Anonymous</p>
            <p className="text-base text-foreground mt-1 whitespace-pre-wrap">{post.content}</p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/50 px-4 py-2 flex items-center justify-between">
        <p className="text-xs text-muted-foreground">{timeAgo}</p>
        <div className="flex items-center gap-4">
            {post.expiresAt && (
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Timer className="h-4 w-4" />
                    <span>Expires {formatDistanceToNow(parseISO(post.expiresAt), { addSuffix: true })}</span>
                </div>
            )}
            <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" onClick={handleLike} className="flex items-center gap-1.5 text-muted-foreground hover:text-red-500">
                    <Heart className="h-4 w-4" />
                    <span className="text-xs">{post.likeCount ?? 0}</span>
                </Button>
            </div>
        </div>
      </CardFooter>
    </Card>
  );
}
