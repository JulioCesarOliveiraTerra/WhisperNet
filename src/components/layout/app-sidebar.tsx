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
} from '@/components/ui/sidebar';
import { Logo } from '../logo';
import { Home, PlusCircle, Users } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { UserNav } from './user-nav';
import { Avatar, AvatarFallback } from '../ui/avatar';

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/') return pathname === path;
    return pathname.startsWith(path);
  };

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
          <SidebarMenuItem>
            <Link href="#" passHref>
              <SidebarMenuButton isActive={false} tooltip="My Groups">
                <Users />
                My Groups
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <div className="flex items-center gap-3 p-2">
            <UserNav />
            <div className="hidden group-data-[state=expanded]:sm:inline">
                <p className="text-sm font-medium">anon_user</p>
                <p className="text-xs text-muted-foreground">user@example.com</p>
            </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
