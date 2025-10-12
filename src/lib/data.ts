import { Group, Post, User } from './types';
import { getPlaceholderImage } from './placeholder-images';
import { add } from 'date-fns';

export const mockUsers: User[] = [
  { id: 'user-1', name: 'User One', avatarUrl: 'https://picsum.photos/seed/u1/100/100' },
  { id: 'user-2', name: 'User Two', avatarUrl: 'https://picsum.photos/seed/u2/100/100' },
];

export const mockGroups: Group[] = [
  {
    id: 'group-1',
    name: 'Office Gossip',
    description: 'What\'s the latest buzz at the water cooler?',
    adminId: 'user-1',
    memberCount: 128,
    postCount: 543,
    avatarUrl: getPlaceholderImage('group-1')?.imageUrl || '',
    dataAiHint: getPlaceholderImage('group-1')?.imageHint,
    communityGuidelines: '1. No real names. 2. No direct threats. 3. Keep it juicy.',
    location: { city: 'San Francisco', state: 'CA' },
  },
  {
    id: 'group-2',
    name: 'Campus Secrets',
    description: 'Confessions and secrets from university life.',
    adminId: 'user-2',
    memberCount: 2048,
    postCount: 12034,
    avatarUrl: getPlaceholderImage('group-2')?.imageUrl || '',
    dataAiHint: getPlaceholderImage('group-2')?.imageHint,
    communityGuidelines: '1. Be respectful of privacy, don\'t dox. 2. No academic dishonesty posts. 3. Support each other.',
    location: { city: 'Berkeley', state: 'CA' },
  },
  {
    id: 'group-3',
    name: 'Hollywood Whispers',
    description: 'Anonymous tips and gossip about the stars.',
    adminId: 'user-1',
    memberCount: 5600,
    postCount: 34890,
    avatarUrl: getPlaceholderImage('group-3')?.imageUrl || '',
    dataAiHint: getPlaceholderImage('group-3')?.imageHint,
    communityGuidelines: '1. Unverified information should be marked as rumor. 2. No paparazzi photos. 3. Respect celebrity privacy where it crosses the line.',
    location: { city: 'Los Angeles', state: 'CA' },
  },
  {
    id: 'group-4',
    name: 'Neighbor Watch',
    description: 'What are your neighbors really up to? Share the local drama.',
    adminId: 'user-2',
    memberCount: 48,
    postCount: 210,
    avatarUrl: getPlaceholderImage('group-4')?.imageUrl || '',
    dataAiHint: getPlaceholderImage('group-4')?.imageHint,
    communityGuidelines: '1. No addresses or identifying information. 2. Focus on light-hearted observations. 3. Be a good neighbor, even anonymously.',
    location: { city: 'San Francisco', state: 'CA' },
  },
  {
    id: 'group-5',
    name: 'The Conspiracy Board',
    description: 'Connect the dots. What are they not telling us?',
    adminId: 'user-1',
    memberCount: 890,
    postCount: 7652,
    avatarUrl: getPlaceholderImage('group-5')?.imageUrl || '',
    dataAiHint: getPlaceholderImage('group-5')?.imageHint,
    communityGuidelines: '1. Healthy skepticism is encouraged. 2. No hate speech. 3. Provide sources if you can.',
    location: { city: 'Roswell', state: 'NM' },
  },
  {
    id: 'group-6',
    name: 'Tech Industry Rumors',
    description: 'Anonymous leaks and speculation about the next big thing.',
    adminId: 'user-2',
    memberCount: 12345,
    postCount: 67890,
    avatarUrl: getPlaceholderImage('group-6')?.imageUrl || '',
    dataAiHint: getPlaceholderImage('group-6')?.imageHint,
    communityGuidelines: '1. Protect your sources. 2. No posting of proprietary code. 3. Speculation is fine, but label it as such.',
    location: { city: 'San Francisco', state: 'CA' },
  },
];

let mockPosts: Post[] = [
    { id: 'post-1', content: 'I heard they are planning layoffs in Q3. My manager was in a "secret" meeting all day.', groupId: 'group-1', authorId: 'user-1', createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), likeCount: 15 },
    { id: 'post-2', content: 'Someone in the library\'s 3rd floor was crying over a failed exam. If you\'re reading this, it gets better!', groupId: 'group-2', authorId: 'user-2', createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), likeCount: 128 },
    { id: 'post-3', content: 'Saw director X and actress Y having a very heated argument at a cafe in Silverlake. Looked intense.', groupId: 'group-3', authorId: 'user-1', createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), likeCount: 256, imageUrl: 'https://picsum.photos/seed/post3/400/300' },
    { id: 'post-4', content: 'Did anyone else see the weird lights in the sky last night? Around 2 AM. Wasn\'t a plane.', groupId: 'group-5', authorId: 'user-2', createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), likeCount: 78 },
    { id: 'post-5', content: 'The new feature for Project Chimera is a total rewrite. They are not telling the marketing team.', groupId: 'group-6', authorId: 'user-1', createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), likeCount: 512, expiresAt: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString() },
    { id: 'post-6', content: 'My neighbor in 3B gets a different food delivery every single night but I never see him. What\'s he eating?!', groupId: 'group-4', authorId: 'user-2', createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), likeCount: 5 },
    { id: 'post-7', content: 'The coffee in the breakroom is just brown water. We need to unionize.', groupId: 'group-1', authorId: 'user-2', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), likeCount: 42 },
];


export function getGroupById(id: string): Group | undefined {
  return mockGroups.find(g => g.id === id);
}

export function getPostsByGroupId(groupId: string): Post[] {
    const now = new Date();
    return mockPosts
        .filter(p => p.groupId === groupId)
        .filter(p => {
            if (!p.expiresAt) return true;
            return new Date(p.expiresAt) > now;
        })
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function addPost(groupId: string, data: { content: string, expiresIn: string, imageUrl?: string }) {
    const now = new Date();
    let expiresAt: Date | undefined = undefined;

    switch (data.expiresIn) {
        case '1h':
            expiresAt = add(now, { hours: 1 });
            break;
        case '24h':
            expiresAt = add(now, { days: 1 });
            break;
        case '7d':
            expiresAt = add(now, { days: 7 });
            break;
    }

    const newPost: Post = {
        id: `post-${Date.now()}`,
        content: data.content,
        authorId: `user-${(Math.floor(Math.random() * 2)) + 1}`,
        createdAt: now.toISOString(),
        groupId: groupId,
        likeCount: 0,
        expiresAt: expiresAt?.toISOString(),
        imageUrl: data.imageUrl,
    };
    mockPosts.unshift(newPost);
}

export function likePost(postId: string) {
    const post = mockPosts.find(p => p.id === postId);
    if (post) {
        post.likeCount = (post.likeCount || 0) + 1;
    }
}
