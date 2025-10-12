'use client';

import { PageHeader } from "@/components/page-header";
import { CreatePostForm } from "@/components/posts/create-post-form";
import { PostList } from "@/components/posts/post-list";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getGroupById, getPostsByGroupId, addPost as addPostToData, likePost as likePostInData, mockGroups } from "@/lib/data";
import { Shield, Users } from "lucide-react";
import { notFound, useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { useEffect, useState, useMemo } from "react";
import { Post, Group } from "@/lib/types";

export default function GroupPage({ params }: { params: { groupId: string } }) {
  const router = useRouter();
  const group = useMemo(() => getGroupById(params.groupId), [params.groupId]);

  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    if (group) {
        setPosts(getPostsByGroupId(group.id));

        const visitedGroups = JSON.parse(localStorage.getItem('visitedGroups') || '{}');
        if (!visitedGroups[group.id]) {
            const groupDetails = mockGroups.find(g => g.id === group.id);
            if (groupDetails) {
                visitedGroups[group.id] = {id: groupDetails.id, name: groupDetails.name, avatarUrl: groupDetails.avatarUrl };
                localStorage.setItem('visitedGroups', JSON.stringify(visitedGroups));
            }
        }
    }
  }, [group]);

  useEffect(() => {
    const interval = setInterval(() => {
        setPosts(currentPosts => {
            const now = new Date();
            const filteredPosts = currentPosts.filter(p => {
                if (!p.expiresAt) return true;
                const expiryDate = new Date(p.expiresAt);
                return expiryDate > now;
            });
            if (filteredPosts.length < currentPosts.length) {
                return filteredPosts;
            }
            return currentPosts;
        });
    }, 1000); 

    return () => clearInterval(interval);
  }, []);

  if (!group) {
    return notFound();
  }

  const handleAddPost = (data: { content: string; expiresIn: string; imageUrl?: string }) => {
    addPostToData(group.id, data);
    setPosts(getPostsByGroupId(group.id));
  };

  const handleLikePost = (postId: string) => {
    likePostInData(postId);
    setPosts(getPostsByGroupId(group.id));
  };

  return (
    <div className="flex flex-col h-full">
      <PageHeader title={group.name}>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              <Shield className="mr-2 h-4 w-4" />
              Guidelines
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Community Guidelines</DialogTitle>
              <DialogDescription className="whitespace-pre-wrap pt-4 text-foreground">
                {group.communityGuidelines}
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </PageHeader>
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>{group.name}</CardTitle>
            <CardDescription>{group.description}</CardDescription>
            <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2">
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4" />
                <span>{group.memberCount.toLocaleString()} members</span>
              </div>
            </div>
          </CardHeader>
        </Card>
        <CreatePostForm onPostCreated={handleAddPost} />
        <PostList posts={posts} onLikePost={handleLikePost} />
      </div>
    </div>
  );
}
