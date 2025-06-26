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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, MoreHorizontal, Eye, RefreshCw, FileText, MessageSquare } from "lucide-react"

interface BookingManagementProps {
  userRole: number
}

export function BookingManagement({ userRole }: BookingManagementProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedBooking, setSelectedBooking] = useState<any>(null)

  const isAdmin = userRole === 1
  const isCustomerCare = userRole === 2

  const mockBookings = [
    {
      id: "BK-2024-001",
      clientName: "Alice Johnson",
      clientEmail: "alice.johnson@email.com",
      providerName: "David Kimani",
      providerEmail: "david.kimani@email.com",
      service: "House Cleaning",
      bnbName: "Sunset Villa",
      bnbLocation: "Nairobi, Kenya",
      bookingDate: "2024-01-25",
      serviceDate: "2024-01-28",
      amount: "KSh 3,500",
      status: "confirmed",
      paymentStatus: "paid",
      createdAt: "2024-01-20",
    },
    {
      id: "BK-2024-002",
      clientName: "Grace Wanjiku",
      clientEmail: "grace.wanjiku@email.com",
      providerName: "Michael Ochieng",
      providerEmail: "michael.ochieng@email.com",
      service: "Massage Therapy",
      bnbName: null,
      bnbLocation: null,
      bookingDate: "2024-01-22",
      serviceDate: "2024-01-26",
      amount: "KSh 2,800",
      status: "pending",
      paymentStatus: "pending",
      createdAt: "2024-01-22",
    },
    {
      id: "BK-2024-003",
      clientName: "John Mwangi",
      clientEmail: "john.mwangi@email.com",
      providerName: "Sarah Njeri",
      providerEmail: "sarah.njeri@email.com",
      service: "Personal Training",
      bnbName: "Ocean View Resort",
      bnbLocation: "Mombasa, Kenya",
      bookingDate: "2024-01-18",
      serviceDate: "2024-01-24",
      amount: "KSh 4,200",
      status: "completed",
      paymentStatus: "paid",
      createdAt: "2024-01-18",
    },
    {
      id: "BK-2024-004",
      clientName: "Mary Akinyi",
      clientEmail: "mary.akinyi@email.com",
      providerName: "Peter Kamau",
      providerEmail: "peter.kamau@email.com",
      service: "Hair Styling",
      bnbName: null,
      bnbLocation: null,
      bookingDate: "2024-01-21",
      serviceDate: "2024-01-25",
      amount: "KSh 1,800",
      status: "canceled",
      paymentStatus: "refunded",
      createdAt: "2024-01-21",
    },
  ]

  const filteredBookings = mockBookings.filter((booking) => {
    const matchesSearch =
      booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.providerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.service.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Confirmed</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
      case "completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>
      case "canceled":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Canceled</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPaymentStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Paid</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
      case "refunded":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Refunded</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Booking Management</h1>
        <p className="text-slate-600 mt-2">
          {isAdmin ? "Monitor and manage all platform bookings" : "View bookings and assist with customer support"}
        </p>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Search & Filter Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search by booking ID, client, provider, or service..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="canceled">Canceled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bookings Table */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Bookings ({filteredBookings.length})</CardTitle>
          <CardDescription>
            {isAdmin
              ? "Complete list of platform bookings with their details and status"
              : "Booking information for customer support purposes"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Provider</TableHead>
                <TableHead>Service</TableHead>
                {isAdmin && <TableHead>Amount</TableHead>} {/* Admin only */}
                <TableHead>Status</TableHead>
                {isAdmin && <TableHead>Payment</TableHead>} {/* Admin only */}
                <TableHead>Service Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell className="font-medium">{booking.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium text-slate-900">{booking.clientName}</div>
                      <div className="text-sm text-slate-500">{booking.clientEmail}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium text-slate-900">{booking.providerName}</div>
                      <div className="text-sm text-slate-500">{booking.providerEmail}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{booking.service}</div>
                      {booking.bnbName && <div className="text-sm text-slate-500">@ {booking.bnbName}</div>}
                    </div>
                  </TableCell>
                  {isAdmin && <TableCell className="font-medium">{booking.amount}</TableCell>}
                  <TableCell>{getStatusBadge(booking.status)}</TableCell>
                  {isAdmin && <TableCell>{getPaymentStatusBadge(booking.paymentStatus)}</TableCell>}
                  <TableCell className="text-sm text-slate-600">{booking.serviceDate}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => setSelectedBooking(booking)}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <MessageSquare className="mr-2 h-4 w-4" />
                          View Chat History
                        </DropdownMenuItem>
                        {isAdmin && (
                          <>
                            <DropdownMenuItem>
                              <FileText className="mr-2 h-4 w-4" />
                              Generate Invoice
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                              <RefreshCw className="mr-2 h-4 w-4" />
                              Change Status
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <RefreshCw className="mr-2 h-4 w-4" />
                              Initiate Refund
                            </DropdownMenuItem>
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

      {/* Booking Details Modal - Hide financial info from Customer Care */}
      <Dialog open={!!selectedBooking} onOpenChange={() => setSelectedBooking(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Booking Details - {selectedBooking?.id}</DialogTitle>
            <DialogDescription>
              {isAdmin ? "Complete information about this booking" : "Support information for this booking"}
            </DialogDescription>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Client Information</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">Name:</span> {selectedBooking.clientName}
                    </div>
                    <div>
                      <span className="text-slate-500">Email:</span> {selectedBooking.clientEmail}
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Provider Information</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">Name:</span> {selectedBooking.providerName}
                    </div>
                    <div>
                      <span className="text-slate-500">Email:</span> {selectedBooking.providerEmail}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Service Details</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">Service:</span> {selectedBooking.service}
                    </div>
                    {isAdmin && (
                      <div>
                        <span className="text-slate-500">Amount:</span> {selectedBooking.amount}
                      </div>
                    )}
                    <div>
                      <span className="text-slate-500">Service Date:</span> {selectedBooking.serviceDate}
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Booking Status</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">Status:</span> {getStatusBadge(selectedBooking.status)}
                    </div>
                    {isAdmin && (
                      <div>
                        <span className="text-slate-500">Payment:</span>{" "}
                        {getPaymentStatusBadge(selectedBooking.paymentStatus)}
                      </div>
                    )}
                    <div>
                      <span className="text-slate-500">Created:</span> {selectedBooking.createdAt}
                    </div>
                  </div>
                </div>
              </div>

              {selectedBooking.bnbName && (
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">BnB Information</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">BnB Name:</span> {selectedBooking.bnbName}
                    </div>
                    <div>
                      <span className="text-slate-500">Location:</span> {selectedBooking.bnbLocation}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
