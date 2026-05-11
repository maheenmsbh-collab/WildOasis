"use client";

import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { IconUserCircle, IconLogout } from "@tabler/icons-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function NavUserDropdown({
  user,
}: {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
}) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged out successfully!");
    navigate("/login");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
       
        <IconUserCircle className="h-6 w-6 text-gray-700 dark:text-gray-200 cursor-pointer hover:text-gray-900 dark:hover:text-gray-50 transition-colors duration-200" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={4}
        className="min-w-[200px] rounded-lg"
      >
        <DropdownMenuLabel className="text-sm p-2">{user.name}</DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuItem
          className="flex items-center gap-2"
          onClick={() => navigate("/account")}
        >
          <IconUserCircle className="w-4 h-4" />Edit Account
        </DropdownMenuItem>

        <DropdownMenuItem
          className="flex items-center gap-2 text-red-600 focus:text-red-700"
          onClick={handleLogout}
        >
          <IconLogout className="w-4 h-4" /> Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
