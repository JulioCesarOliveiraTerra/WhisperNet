import { getPostsByGroupId } from "@/lib/data";
import { PostCard } from "./post-card";

interface PostListProps {
  groupId: string;
}

export function PostList({ groupId }: PostListProps) {
  const posts = getPostsByGroupId(groupId);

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
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
