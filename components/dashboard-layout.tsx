"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  BarChart3,
  Users,
  Calendar,
  CreditCard,
  Building2,
  MessageSquare,
  Settings,
  Search,
  Bell,
  User,
  LogOut,
  Shield,
  HeadphonesIcon,
} from "lucide-react"
import { OverviewDashboard } from "@/components/overview-dashboard"
import { UserManagement } from "@/components/user-management"
import { BookingManagement } from "@/components/booking-management"
import { PaymentManagement } from "@/components/payment-management"
import { BnbManagement } from "@/components/bnb-management"
import { ReviewModeration } from "@/components/review-moderation"
import { SystemSettings } from "@/components/system-settings"
import { ProfileSettings } from "@/components/profile-settings"

interface DashboardLayoutProps {
  user: {
    id: number
    name: string
    email: string
    role: number
    roleName: string
  }
  onLogout: () => void
  onUserUpdate: (user: any) => void
}

export function DashboardLayout({ user, onLogout, onUserUpdate }: DashboardLayoutProps) {
  const [activeSection, setActiveSection] = useState("overview")
  const [searchQuery, setSearchQuery] = useState("")
  const [showProfileSettings, setShowProfileSettings] = useState(false)

  const isAdmin = user.role === 1
  const isCustomerCare = user.role === 2

  const navigationItems = [
    { id: "overview", label: "Overview", icon: BarChart3, roles: [1, 2] },
    { id: "users", label: "User Management", icon: Users, roles: [1, 2] },
    { id: "bookings", label: "Booking Management", icon: Calendar, roles: [1, 2] },
    { id: "payments", label: "Payment & Revenue", icon: CreditCard, roles: [1] },
    { id: "bnbs", label: "BnB Management", icon: Building2, roles: [1] },
    { id: "reviews", label: "Review Moderation", icon: MessageSquare, roles: [1, 2] },
    { id: "settings", label: "System Settings", icon: Settings, roles: [1] },
  ]

  const filteredNavItems = navigationItems.filter((item) => item.roles.includes(user.role))

  const handleProfileUpdate = (updatedUser: any) => {
    onUserUpdate(updatedUser)

    // Update localStorage with new user data
    const storedAuth = localStorage.getItem("hookup_auth")
    if (storedAuth) {
      const authData = JSON.parse(storedAuth)
      authData.user = updatedUser
      localStorage.setItem("hookup_auth", JSON.stringify(authData))
    }
  }

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <OverviewDashboard userRole={user.role} />
      case "users":
        return <UserManagement userRole={user.role} />
      case "bookings":
        return <BookingManagement userRole={user.role} />
      case "payments":
        return <PaymentManagement />
      case "bnbs":
        return <BnbManagement />
      case "reviews":
        return <ReviewModeration userRole={user.role} />
      case "settings":
        return <SystemSettings />
      default:
        return <OverviewDashboard userRole={user.role} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 to-primary-50">
      {/* Header */}
      <header className="techco-header px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">HookUp System</h1>
                <p className="text-xs text-secondary-500 font-medium">Admin Dashboard</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Global Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 w-4 h-4" />
              <Input
                placeholder="Search users, bookings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64 border-secondary-200 focus:border-primary-500 focus:ring-primary-500/20"
              />
            </div>

            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative hover:bg-primary-50">
              <Bell className="w-5 h-5 text-secondary-600" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-gradient-secondary text-white text-xs border-0">
                3
              </Badge>
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-3 hover:bg-primary-50 px-3 py-2 h-auto">
                  <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                    {isAdmin ? (
                      <Shield className="w-5 h-5 text-white" />
                    ) : (
                      <HeadphonesIcon className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-secondary-900">{user.name}</p>
                    <p className="text-xs text-primary-600 font-medium">{user.roleName}</p>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 border-secondary-200">
                <DropdownMenuLabel className="text-secondary-700">My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => setShowProfileSettings(true)}
                  className="text-secondary-700 hover:bg-primary-50 cursor-pointer"
                >
                  <User className="mr-2 h-4 w-4" />
                  Profile Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout} className="text-accent-600 hover:bg-accent-50 cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 techco-sidebar min-h-[calc(100vh-73px)] shadow-2xl">
          <nav className="p-4">
            <div className="space-y-2">
              {filteredNavItems.map((item) => {
                const Icon = item.icon
                const isActive = activeSection === item.id

                return (
                  <Button
                    key={item.id}
                    variant="ghost"
                    className={`w-full justify-start text-left transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-primary text-white shadow-lg hover:bg-gradient-primary"
                        : "text-secondary-300 hover:bg-white/10 hover:text-white"
                    }`}
                    onClick={() => setActiveSection(item.id)}
                  >
                    <Icon className="mr-3 h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </Button>
                )
              })}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 animate-fade-in">{renderContent()}</main>
      </div>

      {/* Profile Settings Modal */}
      <ProfileSettings
        user={user}
        isOpen={showProfileSettings}
        onClose={() => setShowProfileSettings(false)}
        onUserUpdate={handleProfileUpdate}
      />
    </div>
  )
}
