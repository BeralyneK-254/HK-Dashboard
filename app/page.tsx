"use client"

import { useState } from "react"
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

  const handleLogin = (userData: any) => {
    setUser(userData)
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUser(mockUser)
  }

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />
  }

  return <DashboardLayout user={user} onLogout={handleLogout} />
}
