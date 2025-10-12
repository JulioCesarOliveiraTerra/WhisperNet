'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PlusCircle, Search } from "lucide-react";
import Link from "next/link";
import { GroupList } from "@/components/groups/group-list";
import { PageHeader } from "@/components/page-header";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/app-provider";

const locations = ['San Francisco', 'Los Angeles', 'Berkeley', 'Roswell'];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const { user } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace('/welcome');
    }
  }, [user, router]);

  if (!user) {
      return null;
  }

  return (
    <div className="flex flex-col h-full">
      <PageHeader title="Discover Groups" />
      <div className="p-4 sm:p-6 flex-1">
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search groups..." 
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Link href="/groups/create" passHref>
            <Button className="w-full sm:w-auto">
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Group
            </Button>
          </Link>
        </div>
        <div className="mb-6 flex flex-wrap items-center gap-2">
            <p className="text-sm font-medium text-muted-foreground">Filter by location:</p>
            <Button 
                variant={!selectedLocation ? 'secondary': 'outline'}
                size="sm"
                onClick={() => setSelectedLocation(null)}
            >
                All
            </Button>
            {locations.map(loc => (
                 <Button 
                    key={loc}
                    variant={selectedLocation === loc ? 'secondary': 'outline'}
                    size="sm"
                    onClick={() => setSelectedLocation(loc)}
                >
                    {loc}
                </Button>
            ))}
        </div>
        <GroupList searchQuery={searchQuery} locationFilter={selectedLocation} />
      </div>
    </div>
  );
}
