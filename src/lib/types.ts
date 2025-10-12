export type User = {
  id: string;
  name: string;
  avatarUrl: string;
};

export type Post = {
  id: string;
  content: string;
  authorId: string; // Will be anonymized on the frontend
  createdAt: string; // ISO String
  groupId: string;
  likeCount?: number;
  expiresAt?: string; // ISO String
  imageUrl?: string;
};

export type Group = {
  id: string;
  name: string;
  description: string;
  adminId: string; // Anonymous admin
  memberCount: number;
  postCount: number;
  avatarUrl: string;
  dataAiHint?: string;
  communityGuidelines: string;
  location?: {
    city: string;
    state: string;
  };
};
