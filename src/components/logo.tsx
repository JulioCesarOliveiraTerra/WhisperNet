import { EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5 font-bold text-lg", className)}>
      <div className="bg-primary rounded-lg p-1.5">
        <EyeOff className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="hidden group-data-[state=expanded]:sm:inline">WhisperNet</span>
    </div>
  );
}
