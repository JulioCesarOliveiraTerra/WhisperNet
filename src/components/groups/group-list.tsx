'use client';
import { mockGroups } from '@/lib/data';
import { GroupCard } from './group-card';
import { useMemo } from 'react';
import type { Group } from '@/lib/types';

interface GroupListProps {
  searchQuery?: string;
  locationFilter?: string | null;
}

export function GroupList({ searchQuery = '', locationFilter }: GroupListProps) {
  const filteredGroups = useMemo(() => {
    let groups = mockGroups;

    if (searchQuery) {
      groups = groups.filter(group =>
        group.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (locationFilter) {
      groups = groups.filter(group => group.location?.city === locationFilter);
    }

    return groups;
  }, [searchQuery, locationFilter]);

  if (filteredGroups.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>No groups found.</p>
        <p className="text-sm">Try adjusting your search or filter.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {filteredGroups.map((group) => (
        <GroupCard key={group.id} group={group} />
      ))}
    </div>
  );
}
