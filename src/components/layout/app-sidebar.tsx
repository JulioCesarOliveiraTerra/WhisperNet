'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
  SidebarGroup,
  SidebarGroupLabel
} from '@/components/ui/sidebar';
import { Logo } from '../logo';
import { Home, PlusCircle, Users } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { UserNav } from './user-nav';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useEffect, useState } from 'react';
import type { Group } from '@/lib/types';
import { useApp } from '../app-provider';

export function AppSidebar() {
  const pathname = usePathname();
  const [myGroups, setMyGroups] = useState<Group[]>([]);
  const { user } = useApp();

  useEffect(() => {
    const visitedGroups = JSON.parse(localStorage.getItem('visitedGroups') || '{}');
    setMyGroups(Object.values(visitedGroups));
  }, [pathname]); 

  const isActive = (path: string) => {
    if (path === '/') return pathname === path;
    return pathname.startsWith(path);
  };

  if (!user) {
    return null;
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/" passHref>
              <SidebarMenuButton isActive={isActive('/')} tooltip="Home">
                <Home />
                Home
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/groups/create" passHref>
              <SidebarMenuButton isActive={isActive('/groups/create')} tooltip="Create Group">
                <PlusCircle />
                Create Group
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
        {myGroups.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>My Groups</SidebarGroupLabel>
            <SidebarMenu>
              {myGroups.map((group) => (
                <SidebarMenuItem key={group.id}>
                   <Link href={`/groups/${group.id}`} passHref>
                    <SidebarMenuButton isActive={isActive(`/groups/${group.id}`)} tooltip={group.name} size="sm">
                        <Avatar className="w-5 h-5 rounded-md">
                            {group.avatarUrl && <AvatarImage src={group.avatarUrl} alt={group.name} />}
                            <AvatarFallback className="rounded-md text-xs">{group.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      {group.name}
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        )}
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <div className="flex items-center gap-3 p-2">
            <UserNav />
            <div className="hidden group-data-[state=expanded]:sm:inline overflow-hidden">
                <p className="text-sm font-medium truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user.name.toLowerCase().replace(/\s/g, '_')}@temp.net</p>
            </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
