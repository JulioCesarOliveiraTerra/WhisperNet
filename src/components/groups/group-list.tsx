'use client';
import { mockGroups } from '@/lib/data';
import { GroupCard } from './group-card';
import { useMemo } from 'react';

interface GroupListProps {
  searchQuery?: string;
}

export function GroupList({ searchQuery = '' }: GroupListProps) {
  const filteredGroups = useMemo(() => {
    if (!searchQuery) {
      return mockGroups;
    }
    return mockGroups.filter(group =>
      group.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  if (filteredGroups.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>No groups found.</p>
        <p className="text-sm">Try adjusting your search.</p>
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
