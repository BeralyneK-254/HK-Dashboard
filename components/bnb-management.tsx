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
import { Search, MoreHorizontal, Eye, Edit, Check, X, MapPin, Star, Building2 } from "lucide-react"

export function BnbManagement() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [locationFilter, setLocationFilter] = useState("all")
  const [selectedBnb, setSelectedBnb] = useState<any>(null)

  const mockBnbs = [
    {
      id: "BNB-001",
      name: "Sunset Villa",
      owner: "Grace Wanjiku",
      ownerEmail: "grace.wanjiku@email.com",
      ownerPhone: "+254734567890",
      location: "Nairobi, Kenya",
      address: "123 Riverside Drive, Nairobi",
      rooms: 4,
      maxGuests: 8,
      pricePerNight: "KSh 12,000",
      status: "active",
      rating: 4.8,
      totalBookings: 45,
      totalRevenue: "KSh 540,000",
      registrationDate: "2024-01-10",
      lastBooking: "2024-01-18",
      amenities: ["WiFi", "Pool", "Parking", "Kitchen"],
      photos: 8,
    },
    {
      id: "BNB-002",
      name: "Ocean View Resort",
      owner: "David Kimani",
      ownerEmail: "david.kimani@email.com",
      ownerPhone: "+254723456789",
      location: "Mombasa, Kenya",
      address: "456 Beach Road, Mombasa",
      rooms: 6,
      maxGuests: 12,
      pricePerNight: "KSh 18,000",
      status: "active",
      rating: 4.9,
      totalBookings: 62,
      totalRevenue: "KSh 1,116,000",
      registrationDate: "2024-01-05",
      lastBooking: "2024-01-20",
      amenities: ["WiFi", "Beach Access", "Restaurant", "Spa"],
      photos: 12,
    },
    {
      id: "BNB-003",
      name: "Mountain Lodge",
      owner: "Peter Kamau",
      ownerEmail: "peter.kamau@email.com",
      ownerPhone: "+254756789012",
      location: "Nakuru, Kenya",
      address: "789 Highland Avenue, Nakuru",
      rooms: 3,
      maxGuests: 6,
      pricePerNight: "KSh 8,500",
      status: "pending",
      rating: 0,
      totalBookings: 0,
      totalRevenue: "KSh 0",
      registrationDate: "2024-01-19",
      lastBooking: null,
      amenities: ["WiFi", "Fireplace", "Garden", "Hiking"],
      photos: 6,
    },
    {
      id: "BNB-004",
      name: "City Center Apartment",
      owner: "Mary Akinyi",
      ownerEmail: "mary.akinyi@email.com",
      ownerPhone: "+254767890123",
      location: "Kisumu, Kenya",
      address: "321 Central Street, Kisumu",
      rooms: 2,
      maxGuests: 4,
      pricePerNight: "KSh 6,000",
      status: "suspended",
      rating: 3.2,
      totalBookings: 8,
      totalRevenue: "KSh 48,000",
      registrationDate: "2024-01-12",
      lastBooking: "2024-01-16",
      amenities: ["WiFi", "Kitchen", "Laundry"],
      photos: 4,
    },
  ]

  const filteredBnbs = mockBnbs.filter((bnb) => {
    const matchesSearch =
      bnb.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bnb.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bnb.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || bnb.status === statusFilter
    const matchesLocation =
      locationFilter === "all" || bnb.location.toLowerCase().includes(locationFilter.toLowerCase())

    return matchesSearch && matchesStatus && matchesLocation
  })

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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">BnB Management</h1>
        <p className="text-slate-600 mt-2">Manage and monitor all registered BnB properties</p>
      </div>

      {/* BnB Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total BnBs</CardTitle>
            <Building2 className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">127</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">+8 this month</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Active Properties</CardTitle>
            <Check className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">98</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">77% active rate</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Pending Approval</CardTitle>
            <X className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">15</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Needs review</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">4.6</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Excellent</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Search & Filter BnBs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search by name, owner, or location..."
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
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="nairobi">Nairobi</SelectItem>
                <SelectItem value="mombasa">Mombasa</SelectItem>
                <SelectItem value="nakuru">Nakuru</SelectItem>
                <SelectItem value="kisumu">Kisumu</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* BnBs Table */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>BnB Properties ({filteredBnbs.length})</CardTitle>
          <CardDescription>
            Complete list of registered BnB properties with their details and performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Property</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Rooms</TableHead>
                <TableHead>Price/Night</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBnbs.map((bnb) => (
                <TableRow key={bnb.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium text-slate-900">{bnb.name}</div>
                      <div className="text-sm text-slate-500">{bnb.id}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium text-slate-900">{bnb.owner}</div>
                      <div className="text-sm text-slate-500">{bnb.ownerEmail}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span className="text-sm">{bnb.location}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{bnb.rooms} rooms</div>
                      <div className="text-slate-500">{bnb.maxGuests} guests</div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{bnb.pricePerNight}</TableCell>
                  <TableCell>
                    {bnb.rating > 0 ? (
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium">{bnb.rating}</span>
                      </div>
                    ) : (
                      <span className="text-sm text-slate-400">No ratings</span>
                    )}
                  </TableCell>
                  <TableCell>{getStatusBadge(bnb.status)}</TableCell>
                  <TableCell className="font-medium text-green-600">{bnb.totalRevenue}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => setSelectedBnb(bnb)}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Property
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {bnb.status === "pending" && (
                          <>
                            <DropdownMenuItem className="text-green-600">
                              <Check className="mr-2 h-4 w-4" />
                              Approve
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <X className="mr-2 h-4 w-4" />
                              Reject
                            </DropdownMenuItem>
                          </>
                        )}
                        {bnb.status === "active" && (
                          <DropdownMenuItem className="text-red-600">
                            <X className="mr-2 h-4 w-4" />
                            Suspend
                          </DropdownMenuItem>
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

      {/* BnB Details Modal */}
      <Dialog open={!!selectedBnb} onOpenChange={() => setSelectedBnb(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{selectedBnb?.name} - Property Details</DialogTitle>
            <DialogDescription>Complete information about this BnB property</DialogDescription>
          </DialogHeader>
          {selectedBnb && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Property Information</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">Name:</span> {selectedBnb.name}
                    </div>
                    <div>
                      <span className="text-slate-500">ID:</span> {selectedBnb.id}
                    </div>
                    <div>
                      <span className="text-slate-500">Location:</span> {selectedBnb.location}
                    </div>
                    <div>
                      <span className="text-slate-500">Address:</span> {selectedBnb.address}
                    </div>
                    <div>
                      <span className="text-slate-500">Rooms:</span> {selectedBnb.rooms}
                    </div>
                    <div>
                      <span className="text-slate-500">Max Guests:</span> {selectedBnb.maxGuests}
                    </div>
                    <div>
                      <span className="text-slate-500">Price per Night:</span> {selectedBnb.pricePerNight}
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Owner Information</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">Name:</span> {selectedBnb.owner}
                    </div>
                    <div>
                      <span className="text-slate-500">Email:</span> {selectedBnb.ownerEmail}
                    </div>
                    <div>
                      <span className="text-slate-500">Phone:</span> {selectedBnb.ownerPhone}
                    </div>
                    <div>
                      <span className="text-slate-500">Registration Date:</span> {selectedBnb.registrationDate}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Performance Metrics</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">Status:</span> {getStatusBadge(selectedBnb.status)}
                    </div>
                    <div>
                      <span className="text-slate-500">Rating:</span>
                      {selectedBnb.rating > 0 ? (
                        <span className="ml-2 flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span>{selectedBnb.rating}</span>
                        </span>
                      ) : (
                        <span className="ml-2 text-slate-400">No ratings yet</span>
                      )}
                    </div>
                    <div>
                      <span className="text-slate-500">Total Bookings:</span> {selectedBnb.totalBookings}
                    </div>
                    <div>
                      <span className="text-slate-500">Total Revenue:</span>{" "}
                      <span className="font-medium text-green-600">{selectedBnb.totalRevenue}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Last Booking:</span>{" "}
                      {selectedBnb.lastBooking || "No bookings yet"}
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Amenities & Media</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">Photos:</span> {selectedBnb.photos} uploaded
                    </div>
                    <div>
                      <span className="text-slate-500">Amenities:</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedBnb.amenities.map((amenity: string, index: number) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
