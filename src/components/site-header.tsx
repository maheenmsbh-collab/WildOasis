"use client";

import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ModeToggle } from "@/layout/ModeToggle";
import { getUser } from "@/services/usersApi";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { NavUserDropdown } from "./nav-user";


export function SiteHeader() {
  const { data: user, isLoading, isError } = useQuery({
    queryKey: ["user"],
    queryFn: getUser,
  });

  if (isLoading) {
    return (
      <header className="flex h-[80px] w-full items-center justify-center border-b bg-white dark:bg-gray-900 shadow-sm">
        <Loader2 className="animate-spin text-gray-500 dark:text-gray-400" />
      </header>
    );
  }

  if (isError || !user) {
    return (
      <header className="flex h-[120px] w-full items-center justify-center border-b bg-white dark:bg-gray-900 shadow-sm">
        <span className="text-gray-500 dark:text-gray-400">
          Failed to load user
        </span>
      </header>
    );
  }

  const userName = user.user_metadata?.name || "User";
  const userEmail = user.email || "user@example.com";
  const userImage = user.user_metadata?.userImage || "/img/default-user.jpg";

  return (
    <header className="flex h-[100px] w-full items-center justify-between border-b px-10 bg-white dark:bg-gray-900 shadow-sm transition-colors">

      <div className="flex items-center gap-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mx-4 h-6" />
        <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
          Wild Oasis
        </h1>
      </div>

      <div className="flex items-center gap-6">
      
        <ModeToggle />
        <NavUserDropdown user={{ name: userName, email: userEmail, avatar: userImage }} />

  
        <div className="flex items-center gap-2">
          <img
            src={userImage}
            alt={userName}
            width={56}
            height={56}
            className="rounded-full object-cover border w-14 h-14"
            onError={(e) => (e.currentTarget.src = "/img/default-user.jpg")}
          />
          <span className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            {userName}
          </span>
        </div>

    
  
      </div>
    </header>
  );
}
