"use client"

import { useState, useEffect } from "react"
import { LoginPage } from "@/components/login-page"
import { DashboardLayout } from "@/components/dashboard-layout"

// Mock user data - in real app this would come from authentication
const mockUser = {
  id: 1,
  name: "John Doe",
  email: "john@hookup.co.ke",
  role: 1, // 1 = Admin, 2 = Customer Care
  roleName: "Admin",
}

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(mockUser)
  const [isLoading, setIsLoading] = useState(true)

  // Check for existing session on component mount
  useEffect(() => {
    const savedAuth = localStorage.getItem("hookup_auth")
    const savedUser = localStorage.getItem("hookup_user")

    if (savedAuth === "true" && savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser)
        setUser(parsedUser)
        setIsAuthenticated(true)
      } catch (error) {
        console.error("Error parsing saved user data:", error)
        localStorage.removeItem("hookup_auth")
        localStorage.removeItem("hookup_user")
      }
    }
    setIsLoading(false)
  }, [])

  const handleLogin = (userData: any) => {
    setUser(userData)
    setIsAuthenticated(true)
    // Save to localStorage for persistence
    localStorage.setItem("hookup_auth", "true")
    localStorage.setItem("hookup_user", JSON.stringify(userData))
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUser(mockUser)
    // Clear localStorage
    localStorage.removeItem("hookup_auth")
    localStorage.removeItem("hookup_user")
  }

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-tech flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mb-4 mx-auto">
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />
  }

  return <DashboardLayout user={user} onLogout={handleLogout} />
}
