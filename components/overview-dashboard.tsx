"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Users, Calendar, DollarSign, AlertTriangle, CheckCircle, Clock } from "lucide-react"

interface OverviewDashboardProps {
  userRole: number
}

export function OverviewDashboard({ userRole }: OverviewDashboardProps) {
  const isAdmin = userRole === 1

  const kpis = [
    {
      title: "Total Users",
      value: "12,847",
      change: "+12.5%",
      changeType: "positive" as const,
      icon: Users,
      description: "Active platform users",
    },
    {
      title: "Active Bookings",
      value: "1,234",
      change: "+8.2%",
      changeType: "positive" as const,
      icon: Calendar,
      description: "Current active bookings",
    },
    ...(isAdmin
      ? [
          {
            title: "Monthly Revenue",
            value: "KSh 2.4M",
            change: "+15.3%",
            changeType: "positive" as const,
            icon: DollarSign,
            description: "Total platform revenue",
          },
        ]
      : []),
    {
      title: "Pending Issues",
      value: "23",
      change: "-5.1%",
      changeType: "negative" as const,
      icon: AlertTriangle,
      description: "Support tickets pending",
    },
  ]

  const systemHealth = [
    { service: "User Service", status: "healthy", uptime: "99.9%" },
    { service: "Booking Service", status: "healthy", uptime: "99.8%" },
    { service: "Payment Service", status: "warning", uptime: "98.5%" },
    { service: "Notification Service", status: "healthy", uptime: "99.7%" },
  ]

  const recentActivity = [
    { type: "user_registration", message: "New user registered: jane.doe@email.com", time: "2 minutes ago" },
    { type: "booking_confirmed", message: "Booking #BK-2024-001 confirmed", time: "5 minutes ago" },
    { type: "payment_received", message: "Payment received for booking #BK-2024-002", time: "8 minutes ago" },
    { type: "review_submitted", message: "New review submitted for BnB #BNB-456", time: "12 minutes ago" },
    { type: "withdrawal_requested", message: "Provider withdrawal request: KSh 15,000", time: "15 minutes ago" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-600 mt-2">Welcome back! Here's what's happening with your platform today.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon
          return (
            <Card key={index} className="border-0 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">{kpi.title}</CardTitle>
                <Icon className="h-4 w-4 text-slate-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">{kpi.value}</div>
                <div className="flex items-center space-x-2 mt-2">
                  <Badge
                    variant={kpi.changeType === "positive" ? "default" : "destructive"}
                    className={
                      kpi.changeType === "positive"
                        ? "bg-green-100 text-green-800 hover:bg-green-100"
                        : "bg-red-100 text-red-800 hover:bg-red-100"
                    }
                  >
                    {kpi.change}
                  </Badge>
                  <span className="text-xs text-slate-500">{kpi.description}</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Health */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>System Health</span>
            </CardTitle>
            <CardDescription>Real-time status of core platform services</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {systemHealth.map((service, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      service.status === "healthy"
                        ? "bg-green-500"
                        : service.status === "warning"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                    }`}
                  />
                  <span className="text-sm font-medium">{service.service}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-slate-500">{service.uptime}</span>
                  <Badge
                    variant={service.status === "healthy" ? "default" : "secondary"}
                    className={
                      service.status === "healthy" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                    }
                  >
                    {service.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-slate-600" />
              <span>Recent Activity</span>
            </CardTitle>
            <CardDescription>Latest platform activities and events</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-black rounded-full mt-2" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-900">{activity.message}</p>
                  <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* User Distribution Chart */}
      {isAdmin && (
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>User Distribution</CardTitle>
            <CardDescription>Breakdown of users by role and status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Clients</span>
                <span className="text-sm text-slate-600">8,234 (64%)</span>
              </div>
              <Progress value={64} className="h-2" />

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Service Providers</span>
                <span className="text-sm text-slate-600">3,891 (30%)</span>
              </div>
              <Progress value={30} className="h-2" />

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">BnB Owners</span>
                <span className="text-sm text-slate-600">722 (6%)</span>
              </div>
              <Progress value={6} className="h-2" />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
