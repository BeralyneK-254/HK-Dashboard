"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Users, Calendar, DollarSign, AlertTriangle, CheckCircle, Clock, TrendingUp } from "lucide-react"

interface OverviewDashboardProps {
  userRole: number
}

export function OverviewDashboard({ userRole }: OverviewDashboardProps) {
  const isAdmin = userRole === 1
  const isCustomerCare = userRole === 2

  // Admin/CEO KPIs - Full financial access
  const adminKpis = [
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
    {
      title: "Monthly Revenue",
      value: "KSh 2.4M",
      change: "+15.3%",
      changeType: "positive" as const,
      icon: DollarSign,
      description: "Total platform revenue",
    },
    {
      title: "Platform Commission",
      value: "KSh 240K",
      change: "+18.7%",
      changeType: "positive" as const,
      icon: TrendingUp,
      description: "Commission earned this month",
    },
  ]

  // Customer Care KPIs - Support focused, no financial data
  const customerCareKpis = [
    {
      title: "Active Users",
      value: "12,847",
      change: "+12.5%",
      changeType: "positive" as const,
      icon: Users,
      description: "Users needing support",
    },
    {
      title: "Active Bookings",
      value: "1,234",
      change: "+8.2%",
      changeType: "positive" as const,
      icon: Calendar,
      description: "Bookings to monitor",
    },
    {
      title: "Support Tickets",
      value: "23",
      change: "-5.1%",
      changeType: "negative" as const,
      icon: AlertTriangle,
      description: "Pending support requests",
    },
    {
      title: "Resolved Today",
      value: "18",
      change: "+12.3%",
      changeType: "positive" as const,
      icon: CheckCircle,
      description: "Issues resolved today",
    },
  ]

  const kpis = isAdmin ? adminKpis : customerCareKpis

  // Customer Care sees different recent activity - support focused
  const customerCareActivity = [
    { type: "support_ticket", message: "New support ticket: Payment issue reported", time: "2 minutes ago" },
    { type: "user_verification", message: "User verification completed: jane.doe@email.com", time: "5 minutes ago" },
    { type: "booking_issue", message: "Booking cancellation request: BK-2024-001", time: "8 minutes ago" },
    { type: "review_flagged", message: "Review flagged for moderation: BnB #BNB-456", time: "12 minutes ago" },
    { type: "user_suspended", message: "User account suspended: policy violation", time: "15 minutes ago" },
  ]

  const adminActivity = [
    { type: "user_registration", message: "New user registered: jane.doe@email.com", time: "2 minutes ago" },
    { type: "booking_confirmed", message: "Booking #BK-2024-001 confirmed", time: "5 minutes ago" },
    { type: "payment_received", message: "Payment received for booking #BK-2024-002", time: "8 minutes ago" },
    { type: "review_submitted", message: "New review submitted for BnB #BNB-456", time: "12 minutes ago" },
    { type: "withdrawal_requested", message: "Provider withdrawal request: KSh 15,000", time: "15 minutes ago" },
  ]

  const recentActivity = isAdmin ? adminActivity : customerCareActivity

  const systemHealth = [
    { service: "User Service", status: "healthy", uptime: "99.9%" },
    { service: "Booking Service", status: "healthy", uptime: "99.8%" },
    { service: "Payment Service", status: "warning", uptime: "98.5%" },
    { service: "Notification Service", status: "healthy", uptime: "99.7%" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">{isAdmin ? "Admin Dashboard" : "Customer Care Dashboard"}</h1>
        <p className="text-slate-600 mt-2">
          {isAdmin
            ? "Welcome back! Here's what's happening with your platform today."
            : "Welcome back! Here's your support overview for today."}
        </p>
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
        {/* System Health - Both roles can see this */}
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

        {/* Recent Activity - Different for each role */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-slate-600" />
              <span>{isAdmin ? "Platform Activity" : "Support Activity"}</span>
            </CardTitle>
            <CardDescription>
              {isAdmin ? "Latest platform activities and events" : "Latest support activities and tickets"}
            </CardDescription>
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

      {/* User Distribution Chart - ADMIN ONLY */}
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

      {/* Customer Care specific section */}
      {isCustomerCare && (
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Today's Support Summary</CardTitle>
            <CardDescription>Your support performance and pending tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">18</div>
                <div className="text-sm text-slate-500">Tickets Resolved</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">5</div>
                <div className="text-sm text-slate-500">Pending Response</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">4.8</div>
                <div className="text-sm text-slate-500">Avg Rating</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
