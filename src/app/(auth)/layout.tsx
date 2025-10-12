import { Logo } from "@/components/logo";
import Link from "next/link";
import React from "react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
            <Link href="/" className="group/logo">
                <Logo className="text-foreground group-data-[state=expanded]:sm:inline"/>
            </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
