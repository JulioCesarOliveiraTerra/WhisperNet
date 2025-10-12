import { mockGroups } from '@/lib/data';
import { GroupCard } from './group-card';

export function GroupList() {
  const groups = mockGroups;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {groups.map((group) => (
        <GroupCard key={group.id} group={group} />
      ))}
    </div>
  );
}
