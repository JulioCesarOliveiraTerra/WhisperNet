'use client';
import { mockGroups } from '@/lib/data';
import { GroupCard } from './group-card';
import { useMemo } from 'react';
import type { Group } from '@/lib/types';

interface GroupListProps {
  searchQuery?: string;
  userLocation?: { city: string; state: string } | null;
}

export function GroupList({ searchQuery = '', userLocation }: GroupListProps) {
  const filteredAndSortedGroups = useMemo(() => {
    let groups = mockGroups;

    if (searchQuery) {
      groups = groups.filter(group =>
        group.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (userLocation) {
      const localGroups: Group[] = [];
      const otherGroups: Group[] = [];
      groups.forEach(group => {
        if (group.location?.city === userLocation.city && group.location?.state === userLocation.state) {
          localGroups.push(group);
        } else {
          otherGroups.push(group);
        }
      });
      return [...localGroups, ...otherGroups];
    }

    return groups;
  }, [searchQuery, userLocation]);

  if (filteredAndSortedGroups.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>No groups found.</p>
        <p className="text-sm">Try adjusting your search.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {filteredAndSortedGroups.map((group) => (
        <GroupCard key={group.id} group={group} />
      ))}
    </div>
  );
}
