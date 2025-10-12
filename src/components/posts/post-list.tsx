'use client';

import { PostCard } from "./post-card";
import { Post } from "@/lib/types";

interface PostListProps {
  posts: Post[];
  onLikePost: (postId: string) => void;
}

export function PostList({ posts, onLikePost }: PostListProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>No posts yet.</p>
        <p className="text-sm">Be the first to share a whisper!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onLike={onLikePost} />
      ))}
    </div>
  );
}
