'use client';

import { getPostsByGroupId, likePost } from "@/lib/data";
import { PostCard } from "./post-card";
import { useEffect, useState } from "react";
import { Post } from "@/lib/types";

interface PostListProps {
  groupId: string;
}

export function PostList({ groupId }: PostListProps) {
  const [posts, setPosts] = useState<Post[]>(() => getPostsByGroupId(groupId));

  useEffect(() => {
    const interval = setInterval(() => {
        setPosts(currentPosts => {
            const now = new Date();
            const filteredPosts = currentPosts.filter(p => {
                if (!p.expiresAt) return true;
                const expiryDate = new Date(p.expiresAt);
                return expiryDate > now;
            });
            // Only update state if posts have actually been removed
            if (filteredPosts.length < currentPosts.length) {
                return filteredPosts;
            }
            return currentPosts;
        });
    }, 1000); // Check every second for expired posts

    return () => clearInterval(interval);
  }, []);

  const handleLike = (postId: string) => {
    likePost(postId);
    setPosts(getPostsByGroupId(groupId));
  };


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
        <PostCard key={post.id} post={post} onLike={handleLike} />
      ))}
    </div>
  );
}
