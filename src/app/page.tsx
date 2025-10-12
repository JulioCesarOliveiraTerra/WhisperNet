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

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState<{ city: string; state: string } | null>(null);
  const { user } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace('/welcome');
    }
  }, [user, router]);
  
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          // In a real app, you would use a reverse geocoding service here.
          // For this demo, we'll simulate it with a mock location.
          // This simulates getting a location like "San Francisco, CA"
          // Let's pretend the user is in the same location as our first group.
          setLocation({ city: 'San Francisco', state: 'CA' }); 
        },
        (error) => {
          console.error("Error getting location: ", error);
          // Handle case where user denies location access
        }
      );
    }
  }, []);

  if (!user) {
      return null;
  }

  return (
    <div className="flex flex-col h-full">
      <PageHeader title="Discover Groups" />
      <div className="p-4 sm:p-6 flex-1">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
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
        <GroupList searchQuery={searchQuery} userLocation={location} />
      </div>
    </div>
  );
}
