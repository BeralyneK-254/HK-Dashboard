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

  // Check for stored authentication on component mount
  useEffect(() => {
    const checkAuth = () => {
      try {
        const storedAuth = localStorage.getItem("hookup_auth")
        if (storedAuth) {
          const authData = JSON.parse(storedAuth)
          setUser(authData.user)
          setIsAuthenticated(true)
        }
      } catch (error) {
        console.error("Error checking authentication:", error)
        localStorage.removeItem("hookup_auth")
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  const handleLogin = (userData: any) => {
    setUser(userData)
    setIsAuthenticated(true)

    // Store authentication data in localStorage
    const authData = {
      user: userData,
      timestamp: Date.now(),
      expiresIn: 24 * 60 * 60 * 1000, // 24 hours
    }
    localStorage.setItem("hookup_auth", JSON.stringify(authData))
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUser(mockUser)

    // Clear stored authentication data
    localStorage.removeItem("hookup_auth")
  }

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-tech flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />
  }

  return <DashboardLayout user={user} onLogout={handleLogout} onUserUpdate={setUser} />
}
