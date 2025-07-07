"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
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
  DialogFooter,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/hooks/use-toast"
import {
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  Ban,
  CheckCircle,
  Phone,
  Mail,
  Save,
  RefreshCw,
  UserCheck,
  Shield,
  AlertTriangle,
} from "lucide-react"

interface UserManagementProps {
  userRole: number
}

interface User {
  id: number
  name: string
  email: string
  phone: string
  role: number
  roleName: string
  status: string
  verified: boolean
  joinDate: string
  lastActive: string
  totalBookings?: number
  totalSpent?: string
  totalEarned?: string
  totalProperties?: number
  activityLevel?: string
}

export function UserManagement({ userRole }: UserManagementProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [suspendingUser, setSuspendingUser] = useState<User | null>(null)
  const [verifyingUser, setVerifyingUser] = useState<{ user: User; type: "email" | "phone" } | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [suspendReason, setSuspendReason] = useState("")

  const isAdmin = userRole === 1

  // Mock users data
  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice.johnson@email.com",
      phone: "+254712345678",
      role: 3,
      roleName: "Client",
      status: "active",
      verified: true,
      joinDate: "2024-01-15",
      lastActive: "2024-01-20",
      totalBookings: 12,
      totalSpent: "KSh 45,000",
    },
    {
      id: 2,
      name: "David Kimani",
      email: "david.kimani@email.com",
      phone: "+254723456789",
      role: 4,
      roleName: "Service Provider",
      status: "active",
      verified: true,
      joinDate: "2024-01-10",
      lastActive: "2024-01-20",
      totalBookings: 28,
      totalEarned: "KSh 125,000",
    },
    {
      id: 3,
      name: "Grace Wanjiku",
      email: "grace.wanjiku@email.com",
      phone: "+254734567890",
      role: 5,
      roleName: "BnB Owner",
      status: "pending",
      verified: false,
      joinDate: "2024-01-18",
      lastActive: "2024-01-19",
      totalProperties: 2,
      totalEarned: "KSh 85,000",
    },
    {
      id: 4,
      name: "Michael Ochieng",
      email: "michael.ochieng@email.com",
      phone: "+254745678901",
      role: 3,
      roleName: "Client",
      status: "suspended",
      verified: true,
      joinDate: "2024-01-05",
      lastActive: "2024-01-15",
      totalBookings: 3,
      totalSpent: "KSh 8,500",
    },
  ])

  const getFilteredUserData = (user: User) => {
    if (!isAdmin) {
      // Remove sensitive financial information for Customer Care
      const { totalSpent, totalEarned, ...safeUserData } = user
      return {
        ...safeUserData,
        activityLevel:
          user.totalBookings && user.totalBookings > 10
            ? "High"
            : user.totalBookings && user.totalBookings > 5
              ? "Medium"
              : "Low",
      }
    }
    return user
  }

  const filteredUsers = users.map(getFilteredUserData).filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phone.includes(searchQuery)
    const matchesRole = roleFilter === "all" || user.roleName.toLowerCase().includes(roleFilter.toLowerCase())
    const matchesStatus = statusFilter === "all" || user.status === statusFilter

    return matchesSearch && matchesRole && matchesStatus
  })

  const handleEditUser = async (updatedUser: User) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Update users array
      setUsers((prev) => prev.map((user) => (user.id === updatedUser.id ? { ...user, ...updatedUser } : user)))

      toast({
        title: "Success",
        description: "User details updated successfully",
      })

      setEditingUser(null)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update user details",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSuspendUser = async (user: User, reason: string) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Update user status
      setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, status: "suspended" } : u)))

      toast({
        title: "User Suspended",
        description: `${user.name} has been suspended successfully`,
      })

      setSuspendingUser(null)
      setSuspendReason("")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to suspend user",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyUser = async (user: User, type: "email" | "phone") => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Update user verification status
      setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, verified: true } : u)))

      toast({
        title: "Verification Complete",
        description: `${user.name}'s ${type} has been verified successfully`,
      })

      setVerifyingUser(null)
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to verify ${type}`,
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleActivateUser = async (user: User) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Update user status
      setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, status: "active" } : u)))

      toast({
        title: "User Activated",
        description: `${user.name} has been activated successfully`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to activate user",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
      case "suspended":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Suspended</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getRoleBadge = (roleName: string) => {
    switch (roleName) {
      case "Client":
        return (
          <Badge variant="outline" className="border-blue-200 text-blue-800">
            Client
          </Badge>
        )
      case "Service Provider":
        return (
          <Badge variant="outline" className="border-purple-200 text-purple-800">
            Provider
          </Badge>
        )
      case "BnB Owner":
        return (
          <Badge variant="outline" className="border-orange-200 text-orange-800">
            BnB Owner
          </Badge>
        )
      default:
        return <Badge variant="outline">{roleName}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">User Management</h1>
        <p className="text-slate-600 mt-2">
          {isAdmin ? "Manage and monitor all platform users" : "View user information and provide support"}
        </p>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Search & Filter Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search by name, email, or phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="client">Clients</SelectItem>
                <SelectItem value="provider">Service Providers</SelectItem>
                <SelectItem value="bnb">BnB Owners</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Users ({filteredUsers.length})</CardTitle>
          <CardDescription>Complete list of platform users with their details and status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Verified</TableHead>
                <TableHead>Join Date</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium text-slate-900">{user.name}</div>
                      <div className="text-sm text-slate-500">{user.email}</div>
                      <div className="text-sm text-slate-500">{user.phone}</div>
                    </div>
                  </TableCell>
                  <TableCell>{getRoleBadge(user.roleName)}</TableCell>
                  <TableCell>{getStatusBadge(user.status)}</TableCell>
                  <TableCell>
                    {user.verified ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">{user.joinDate}</TableCell>
                  <TableCell className="text-sm text-slate-600">{user.lastActive}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => setSelectedUser(user)}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        {isAdmin && (
                          <>
                            <DropdownMenuItem onClick={() => setEditingUser(user)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Profile
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {!user.verified && (
                              <>
                                <DropdownMenuItem onClick={() => setVerifyingUser({ user, type: "phone" })}>
                                  <Phone className="mr-2 h-4 w-4" />
                                  Verify Phone
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setVerifyingUser({ user, type: "email" })}>
                                  <Mail className="mr-2 h-4 w-4" />
                                  Verify Email
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                              </>
                            )}
                            {user.status === "suspended" ? (
                              <DropdownMenuItem onClick={() => handleActivateUser(user)} className="text-green-600">
                                <UserCheck className="mr-2 h-4 w-4" />
                                Activate Account
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem onClick={() => setSuspendingUser(user)} className="text-red-600">
                                <Ban className="mr-2 h-4 w-4" />
                                Suspend Account
                              </DropdownMenuItem>
                            )}
                          </>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* User Details Modal */}
      <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
            <DialogDescription>
              {isAdmin ? "Complete information about" : "Support information for"} {selectedUser?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-slate-900 mb-2">Personal Information</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">Name:</span> {selectedUser.name}
                    </div>
                    <div>
                      <span className="text-slate-500">Email:</span> {selectedUser.email}
                    </div>
                    <div>
                      <span className="text-slate-500">Phone:</span> {selectedUser.phone}
                    </div>
                    <div>
                      <span className="text-slate-500">Role:</span> {selectedUser.roleName}
                    </div>
                    <div>
                      <span className="text-slate-500">Status:</span> {getStatusBadge(selectedUser.status)}
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-slate-900 mb-2">
                    {isAdmin ? "Financial Summary" : "Activity Summary"}
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">Join Date:</span> {selectedUser.joinDate}
                    </div>
                    <div>
                      <span className="text-slate-500">Last Active:</span> {selectedUser.lastActive}
                    </div>
                    {isAdmin ? (
                      <>
                        {selectedUser.totalBookings && (
                          <div>
                            <span className="text-slate-500">Total Bookings:</span> {selectedUser.totalBookings}
                          </div>
                        )}
                        {selectedUser.totalSpent && (
                          <div>
                            <span className="text-slate-500">Total Spent:</span> {selectedUser.totalSpent}
                          </div>
                        )}
                        {selectedUser.totalEarned && (
                          <div>
                            <span className="text-slate-500">Total Earned:</span> {selectedUser.totalEarned}
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        {selectedUser.totalBookings && (
                          <div>
                            <span className="text-slate-500">Total Bookings:</span> {selectedUser.totalBookings}
                          </div>
                        )}
                        {selectedUser.activityLevel && (
                          <div>
                            <span className="text-slate-500">Activity Level:</span>
                            <Badge variant="outline" className="ml-2">
                              {selectedUser.activityLevel}
                            </Badge>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit User Modal */}
      <Dialog open={!!editingUser} onOpenChange={() => setEditingUser(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit User Profile</DialogTitle>
            <DialogDescription>Update user information and settings</DialogDescription>
          </DialogHeader>
          {editingUser && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Full Name</Label>
                  <Input
                    id="edit-name"
                    value={editingUser.name}
                    onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-email">Email</Label>
                  <Input
                    id="edit-email"
                    type="email"
                    value={editingUser.email}
                    onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-phone">Phone</Label>
                  <Input
                    id="edit-phone"
                    value={editingUser.phone}
                    onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-status">Status</Label>
                  <Select
                    value={editingUser.status}
                    onValueChange={(value) => setEditingUser({ ...editingUser, status: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="suspended">Suspended</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingUser(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => editingUser && handleEditUser(editingUser)}
              disabled={isLoading}
              className="bg-gradient-primary hover:bg-gradient-primary/90"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Suspend User Modal */}
      <AlertDialog open={!!suspendingUser} onOpenChange={() => setSuspendingUser(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <span>Suspend User Account</span>
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to suspend {suspendingUser?.name}'s account? This action will prevent them from
              accessing the platform.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="suspend-reason">Reason for suspension</Label>
              <Textarea
                id="suspend-reason"
                placeholder="Please provide a reason for this suspension..."
                value={suspendReason}
                onChange={(e) => setSuspendReason(e.target.value)}
              />
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSuspendReason("")}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => suspendingUser && handleSuspendUser(suspendingUser, suspendReason)}
              disabled={!suspendReason.trim() || isLoading}
              className="bg-red-600 hover:bg-red-700"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Suspending...
                </>
              ) : (
                "Suspend Account"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Verify User Modal */}
      <AlertDialog open={!!verifyingUser} onOpenChange={() => setVerifyingUser(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-600" />
              <span>Verify User {verifyingUser?.type === "email" ? "Email" : "Phone"}</span>
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to manually verify {verifyingUser?.user.name}'s {verifyingUser?.type}? This will
              mark their {verifyingUser?.type} as verified in the system.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => verifyingUser && handleVerifyUser(verifyingUser.user, verifyingUser.type)}
              disabled={isLoading}
              className="bg-green-600 hover:bg-green-700"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Verifying...
                </>
              ) : (
                `Verify ${verifyingUser?.type === "email" ? "Email" : "Phone"}`
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
