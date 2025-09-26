"use client"

import type React from "react"
import { Navbar } from "./Navbar"
import { ProtectedRoute } from "./ProtectedRoute"

interface LayoutProps {
  children: React.ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-6 py-8">{children}</main>
      </div>
    </ProtectedRoute>
  )
}
