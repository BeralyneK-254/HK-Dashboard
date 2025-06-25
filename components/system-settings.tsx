"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Settings,
  CreditCard,
  Shield,
  Users,
  FileText,
  MoreHorizontal,
  Edit,
  Trash2,
  Plus,
  Eye,
  Download,
  AlertTriangle,
} from "lucide-react"

export function SystemSettings() {
  const [activeTab, setActiveTab] = useState("platform")
  const [isAddUserOpen, setIsAddUserOpen] = useState(false)

  // Mock admin users
  const mockAdminUsers = [
    {
      id: 1,
      name: "John Doe",
      email: "john@hookup.co.ke",
      role: "Admin",
      status: "active",
      lastLogin: "2024-01-20 14:30",
      permissions: ["full_access"],
      createdAt: "2024-01-01",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@hookup.co.ke",
      role: "Customer Care",
      status: "active",
      lastLogin: "2024-01-19 16:45",
      permissions: ["user_support", "booking_management"],
      createdAt: "2024-01-05",
    },
    {
      id: 3,
      name: "Mike Wilson",
      email: "mike@hookup.co.ke",
      role: "Customer Care",
      status: "inactive",
      lastLogin: "2024-01-15 09:20",
      permissions: ["user_support"],
      createdAt: "2024-01-10",
    },
  ]

  // Mock audit logs
  const mockAuditLogs = [
    {
      id: 1,
      user: "John Doe",
      action: "Updated commission rates",
      details: "Changed client commission from 8% to 10%",
      timestamp: "2024-01-20 14:30:00",
      ipAddress: "192.168.1.100",
      severity: "medium",
    },
    {
      id: 2,
      user: "Jane Smith",
      action: "Approved withdrawal request",
      details: "Approved withdrawal WD-2024-001 for KSh 15,000",
      timestamp: "2024-01-20 11:15:00",
      ipAddress: "192.168.1.101",
      severity: "low",
    },
    {
      id: 3,
      user: "John Doe",
      action: "Suspended user account",
      details: "Suspended user account for michael.ochieng@email.com",
      timestamp: "2024-01-19 16:45:00",
      ipAddress: "192.168.1.100",
      severity: "high",
    },
    {
      id: 4,
      user: "System",
      action: "Failed login attempt",
      details: "Multiple failed login attempts from IP 192.168.1.200",
      timestamp: "2024-01-19 10:30:00",
      ipAddress: "192.168.1.200",
      severity: "high",
    },
    {
      id: 5,
      user: "Jane Smith",
      action: "Updated BnB status",
      details: "Changed BnB-003 status from pending to active",
      timestamp: "2024-01-18 13:20:00",
      ipAddress: "192.168.1.101",
      severity: "low",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
      case "inactive":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Inactive</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">High</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Medium</Badge>
      case "low":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Low</Badge>
      default:
        return <Badge variant="secondary">{severity}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">System Settings</h1>
        <p className="text-slate-600 mt-2">Configure platform settings and manage administrative access</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="platform">Platform</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="admins">Admin Users</TabsTrigger>
          <TabsTrigger value="audit">Audit Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="platform" className="space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>Platform Configuration</span>
              </CardTitle>
              <CardDescription>General platform settings and configurations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="platform-name">Platform Name</Label>
                  <Input id="platform-name" defaultValue="HookUp System" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="support-email">Support Email</Label>
                  <Input id="support-email" defaultValue="support@hookup.co.ke" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="platform-description">Platform Description</Label>
                <Textarea
                  id="platform-description"
                  defaultValue="Kenya's premier platform connecting clients with professional service providers and quality BnB accommodations."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="min-age">Minimum Age Requirement</Label>
                  <Select defaultValue="18">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="16">16 years</SelectItem>
                      <SelectItem value="18">18 years</SelectItem>
                      <SelectItem value="21">21 years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="booking-window">Booking Window (hours)</Label>
                  <Input id="booking-window" type="number" defaultValue="24" />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-slate-900">Feature Toggles</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Enable Reviews</Label>
                      <p className="text-sm text-slate-500">Allow users to leave reviews for services</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Enable Provider Wallets</Label>
                      <p className="text-sm text-slate-500">Allow providers to maintain wallet balances</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Enable BnB Registration Fees</Label>
                      <p className="text-sm text-slate-500">Charge fees for BnB property registration</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <Button className="bg-black hover:bg-slate-800">Save Platform Settings</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="w-5 h-5" />
                <span>Payment Configuration</span>
              </CardTitle>
              <CardDescription>Configure commission rates, fees, and payment settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="client-commission">Client Commission (%)</Label>
                  <Input id="client-commission" type="number" defaultValue="10" min="0" max="100" step="0.1" />
                  <p className="text-sm text-slate-500">Commission charged to clients per booking</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="provider-commission">Provider Commission (%)</Label>
                  <Input id="provider-commission" type="number" defaultValue="8" min="0" max="100" step="0.1" />
                  <p className="text-sm text-slate-500">Commission charged to service providers</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="bnb-commission">BnB Commission (%)</Label>
                  <Input id="bnb-commission" type="number" defaultValue="12" min="0" max="100" step="0.1" />
                  <p className="text-sm text-slate-500">Commission for BnB bookings</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bnb-registration-fee">BnB Registration Fee (KSh)</Label>
                  <Input id="bnb-registration-fee" type="number" defaultValue="500" min="0" />
                  <p className="text-sm text-slate-500">One-time fee for BnB registration</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-slate-900">M-Pesa Settings</h4>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="mpesa-shortcode">M-Pesa Shortcode</Label>
                    <Input id="mpesa-shortcode" defaultValue="174379" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mpesa-passkey">M-Pesa Passkey</Label>
                    <Input id="mpesa-passkey" type="password" defaultValue="••••••••••••••••" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="withdrawal-fee">Withdrawal Fee (KSh)</Label>
                    <Input id="withdrawal-fee" type="number" defaultValue="50" min="0" />
                    <p className="text-sm text-slate-500">Fee charged for provider withdrawals</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="min-withdrawal">Minimum Withdrawal (KSh)</Label>
                    <Input id="min-withdrawal" type="number" defaultValue="100" min="0" />
                    <p className="text-sm text-slate-500">Minimum amount for withdrawals</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-slate-900">Payment Processing</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Auto-approve withdrawals under KSh 5,000</Label>
                      <p className="text-sm text-slate-500">Automatically process small withdrawal requests</p>
                    </div>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Enable payment reminders</Label>
                      <p className="text-sm text-slate-500">Send reminders for pending payments</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <Button className="bg-black hover:bg-slate-800">Save Payment Settings</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span>Security Configuration</span>
              </CardTitle>
              <CardDescription>Configure security settings and access controls</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium text-slate-900">Authentication Settings</h4>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                    <Input id="session-timeout" type="number" defaultValue="60" min="5" max="480" />
                    <p className="text-sm text-slate-500">Auto-logout after inactivity</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="max-login-attempts">Max Login Attempts</Label>
                    <Input id="max-login-attempts" type="number" defaultValue="5" min="3" max="10" />
                    <p className="text-sm text-slate-500">Lock account after failed attempts</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="lockout-duration">Account Lockout Duration (minutes)</Label>
                    <Input id="lockout-duration" type="number" defaultValue="30" min="5" max="1440" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password-expiry">Password Expiry (days)</Label>
                    <Input id="password-expiry" type="number" defaultValue="90" min="30" max="365" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-slate-900">Password Requirements</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Require uppercase letters</Label>
                      <p className="text-sm text-slate-500">Password must contain uppercase letters</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Require numbers</Label>
                      <p className="text-sm text-slate-500">Password must contain numbers</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Require special characters</Label>
                      <p className="text-sm text-slate-500">Password must contain special characters</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="min-password-length">Minimum Password Length</Label>
                  <Input id="min-password-length" type="number" defaultValue="8" min="6" max="20" />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-slate-900">Rate Limiting</h4>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="api-rate-limit">API Rate Limit (requests/minute)</Label>
                    <Input id="api-rate-limit" type="number" defaultValue="100" min="10" max="1000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-rate-limit">Login Rate Limit (attempts/minute)</Label>
                    <Input id="login-rate-limit" type="number" defaultValue="10" min="3" max="50" />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <Button className="bg-black hover:bg-slate-800">Save Security Settings</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="admins" className="space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="w-5 h-5" />
                    <span>Admin User Management</span>
                  </CardTitle>
                  <CardDescription>Manage administrative users and their permissions</CardDescription>
                </div>
                <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-black hover:bg-slate-800">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Admin User
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Admin User</DialogTitle>
                      <DialogDescription>Create a new administrative user account</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="new-user-name">Full Name</Label>
                        <Input id="new-user-name" placeholder="Enter full name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="new-user-email">Email Address</Label>
                        <Input id="new-user-email" type="email" placeholder="Enter email address" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="new-user-role">Role</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="customer_care">Customer Care</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="new-user-password">Temporary Password</Label>
                        <Input id="new-user-password" type="password" placeholder="Enter temporary password" />
                      </div>
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={() => setIsAddUserOpen(false)}>
                          Cancel
                        </Button>
                        <Button className="bg-black hover:bg-slate-800">Create User</Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Login</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockAdminUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium text-slate-900">{user.name}</div>
                          <div className="text-sm text-slate-500">{user.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            user.role === "Admin"
                              ? "border-purple-200 text-purple-800"
                              : "border-blue-200 text-blue-800"
                          }
                        >
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>{getStatusBadge(user.status)}</TableCell>
                      <TableCell className="text-sm text-slate-600">{user.lastLogin}</TableCell>
                      <TableCell className="text-sm text-slate-600">{user.createdAt}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit User
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete User
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="w-5 h-5" />
                    <span>Audit Logs</span>
                  </CardTitle>
                  <CardDescription>Track all administrative actions and system events</CardDescription>
                </div>
                <div className="flex space-x-2">
                  <Select defaultValue="all">
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severity</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>IP Address</TableHead>
                    <TableHead>Timestamp</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockAuditLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {log.user === "System" && <AlertTriangle className="w-4 h-4 text-orange-500" />}
                          <span className="font-medium text-slate-900">{log.user}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{log.action}</TableCell>
                      <TableCell className="max-w-xs">
                        <div className="text-sm text-slate-600 truncate">{log.details}</div>
                      </TableCell>
                      <TableCell>{getSeverityBadge(log.severity)}</TableCell>
                      <TableCell className="text-sm text-slate-600">{log.ipAddress}</TableCell>
                      <TableCell className="text-sm text-slate-600">{log.timestamp}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
