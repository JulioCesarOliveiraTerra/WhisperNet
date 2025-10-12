import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { Post } from "@/lib/types";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { generateColor } from "@/lib/utils";
import { ModeratePostButton } from "./moderate-post-button";
import { getGroupById } from "@/lib/data";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  // A simple way to get a consistent color for an anonymous author
  const authorColor = generateColor(post.authorId);
  const group = getGroupById(post.groupId);

  // In a real app, you'd check if the current user is the admin
  const isAdmin = true; 

  return (
    <Card className="overflow-hidden">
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
        <p className="text-xs text-muted-foreground">{post.createdAt}</p>
        {isAdmin && group && (
            <ModeratePostButton post={post} communityGuidelines={group.communityGuidelines} />
        )}
      </CardFooter>
    </Card>
  );
}
