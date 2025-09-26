"use client"

import type React from "react"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { LogOut, Database, Menu } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth()

  if (!user) return null

  const initials = user?.name
    ? user.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
    : "A"

  return (
    <nav className="border-b border-border bg-card relative z-50">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Left side - Logo and Title */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <Database className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
          <h1 className="text-sm sm:text-xl font-semibold text-foreground truncate">
            Partner Library
          </h1>
        </div>

        {/* Right side - User info and actions */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {/* Welcome text - hidden on small screens */}
          <span className="hidden sm:inline text-sm text-muted-foreground">
            Welcome back, {user.name}
          </span>

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="sm:hidden flex">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[240px] sm:w-[300px]">
              <div className="flex flex-col space-y-6 mt-6">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
                <div className="border-t pt-4">
                  <Button 
                    variant="outline" 
                    onClick={logout}
                    className="w-full flex items-center space-x-2 justify-start"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Desktop - Simple logout button (hidden on mobile) */}
          <Button 
            variant="outline" 
            onClick={logout}
            className="hidden sm:flex items-center space-x-2"
            size="sm"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden lg:inline">Logout</span>
          </Button>

          {/* Desktop - Dropdown menu (hidden on mobile) */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                className="relative h-8 w-8 sm:h-10 sm:w-10 rounded-full border-2 border-blue-500 hidden sm:flex"
              >
                <Avatar className="h-6 w-6 sm:h-8 sm:w-8">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs sm:text-sm">
                    {initials}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              className="w-56 z-[100]" 
              align="end" 
              sideOffset={5}
            >
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user.name}</p>
                  <p className="text-xs leading-none text-muted-foreground truncate">
                    {user.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={logout}
                className="cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-600"
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  )
}