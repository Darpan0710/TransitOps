"use client";

import React from "react";
import { useTheme } from "next-themes";
import { useSidebarStore, useCommandPaletteStore } from "@/stores/ui-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  Command,
  LogOut,
  User,
  Settings,
  Shield,
  HelpCircle,
} from "lucide-react";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const { toggleMobile } = useSidebarStore();
  const { toggle: toggleCommand } = useCommandPaletteStore();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-[var(--border-color)] bg-[var(--card-bg)]/80 backdrop-blur-xl px-4 lg:px-6">
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon-sm"
        className="lg:hidden"
        onClick={toggleMobile}
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Search */}
      <div className="flex-1 max-w-md">
        <button
          onClick={toggleCommand}
          className="flex h-9 w-full items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--muted)] px-3 text-sm text-[var(--muted-fg)] transition-colors hover:bg-[var(--surface)] cursor-pointer"
        >
          <Search className="h-4 w-4" />
          <span className="hidden sm:inline">Search anything...</span>
          <span className="sm:hidden">Search...</span>
          <kbd className="ml-auto hidden rounded-md border border-[var(--border-color)] bg-[var(--card-bg)] px-1.5 py-0.5 text-[10px] font-mono text-[var(--muted-fg)] sm:inline-block">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-2">
        {/* Theme Toggle */}
        {mounted && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-[var(--muted-fg)] hover:text-[var(--fg)]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
        )}

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className="relative text-[var(--muted-fg)] hover:text-[var(--fg)]"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--danger)] text-[10px] font-bold text-white">
                3
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between">
              Notifications
              <Badge variant="secondary" className="text-[10px]">3 new</Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="max-h-64 overflow-y-auto">
              <DropdownMenuItem className="flex flex-col items-start gap-1 py-3 cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-[var(--warning)]" />
                  <span className="font-medium text-sm">Maintenance Due</span>
                </div>
                <p className="text-xs text-[var(--muted-fg)] pl-4">
                  Vehicle TRK-007 is due for routine maintenance in 3 days
                </p>
                <span className="text-[10px] text-[var(--muted-fg)] pl-4">2 hours ago</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start gap-1 py-3 cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-[var(--success)]" />
                  <span className="font-medium text-sm">Trip Completed</span>
                </div>
                <p className="text-xs text-[var(--muted-fg)] pl-4">
                  Trip TRP-0142 completed successfully. Distance: 342 km
                </p>
                <span className="text-[10px] text-[var(--muted-fg)] pl-4">4 hours ago</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start gap-1 py-3 cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-[var(--danger)]" />
                  <span className="font-medium text-sm">License Expiring</span>
                </div>
                <p className="text-xs text-[var(--muted-fg)] pl-4">
                  Driver Alex Kumar&apos;s license expires in 7 days
                </p>
                <span className="text-[10px] text-[var(--muted-fg)] pl-4">1 day ago</span>
              </DropdownMenuItem>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-center text-[var(--primary)] cursor-pointer">
              View all notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="relative h-9 gap-2 rounded-xl px-2 hover:bg-[var(--muted)]"
            >
              <Avatar className="h-7 w-7">
                <AvatarImage src="/avatars/user.png" alt="User" />
                <AvatarFallback className="text-xs bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] text-white">
                  JD
                </AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium lg:inline-block">
                John Doe
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">John Doe</p>
                <p className="text-xs text-[var(--muted-fg)]">
                  john@transitops.io
                </p>
                <Badge variant="info" className="w-fit text-[10px] mt-1">
                  Fleet Manager
                </Badge>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <Shield className="mr-2 h-4 w-4" />
                Security
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <HelpCircle className="mr-2 h-4 w-4" />
                Help & Support
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-[var(--danger)] cursor-pointer">
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
