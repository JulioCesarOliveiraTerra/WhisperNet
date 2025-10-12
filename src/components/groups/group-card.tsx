import Image from 'next/image';
import { Users, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Group } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

interface GroupCardProps {
  group: Group;
}

export function GroupCard({ group }: GroupCardProps) {
  return (
    <Link href={`/groups/${group.id}`} className="block h-full">
      <Card className="h-full flex flex-col hover:border-accent transition-colors duration-300 bg-card/50 hover:bg-card">
        <CardHeader className="flex-row items-start gap-4 space-y-0">
          <Avatar className="w-12 h-12 rounded-lg">
            {group.avatarUrl && <AvatarImage src={group.avatarUrl} alt={group.name} className="object-cover" data-ai-hint={group.dataAiHint} />}
            <AvatarFallback className="rounded-lg">{group.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <CardTitle>{group.name}</CardTitle>
            <CardDescription className="mt-1 line-clamp-2">{group.description}</CardDescription>
          </div>
        </CardHeader>
        <CardFooter className="flex items-center gap-4 text-xs text-muted-foreground mt-auto">
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4" />
            <span>{group.memberCount.toLocaleString()} members</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MessageSquare className="h-4 w-4" />
            <span>{group.postCount.toLocaleString()} posts</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
