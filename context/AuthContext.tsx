"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  name: string
  email: string
  token: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem("admin_user")
    if (storedUser && storedUser !== "undefined" && storedUser !== "null") {
      try {
        const parsedData = JSON.parse(storedUser)
        
        // Extract user data from the nested structure
        if (parsedData.data && parsedData.data.admin) {
          const adminData = parsedData.data.admin
          const userData: User = {
            id: adminData._id || adminData.id,
            name: adminData.name,
            email: adminData.email,
            token: parsedData.token
          }
          setUser(userData)
        }
      } catch (error) {
        console.error("Invalid stored user:", error)
        localStorage.removeItem("admin_user")
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch("https://admin-portal-17ft.onrender.com/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (data.success && data.data && data.data.admin) {
        // Store the entire response
        localStorage.setItem("admin_user", JSON.stringify(data))
        
        // Extract and set only the user data we need
        const adminData = data.data.admin
        const userData: User = {
          id: adminData._id || adminData.id,
          name: adminData.name,
          email: adminData.email,
          token: data.token
        }
        setUser(userData)
        return true
      } else {
        return false
      }
    } catch (error) {
      console.error("Login error:", error)
      return false
    }
  }

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    setLoading(true)
    try {
      const response = await fetch("https://admin-portal-17ft.onrender.com/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      })

      if (!response.ok) return false

      const data = await response.json()
      
      // Store the entire response
      localStorage.setItem("admin_user", JSON.stringify(data))
      
      // Extract and set only the user data we need
      if (data.data && data.data.admin) {
        const adminData = data.data.admin
        const userData: User = {
          id: adminData._id || adminData.id,
          name: adminData.name,
          email: adminData.email,
          token: data.token
        }
        setUser(userData)
      }
      return true
    } catch (error) {
      console.error("Registration error:", error)
      return false
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("admin_user")
  }

  const value: AuthContextType = { user, login, register, logout, loading }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}