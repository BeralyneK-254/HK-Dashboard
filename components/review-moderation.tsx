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
import { Search, MoreHorizontal, Eye, Flag, Check, X, Star, MessageSquare } from "lucide-react"

interface ReviewModerationProps {
  userRole: number
}

export function ReviewModeration({ userRole }: ReviewModerationProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [ratingFilter, setRatingFilter] = useState("all")
  const [selectedReview, setSelectedReview] = useState<any>(null)

  const isAdmin = userRole === 1

  const mockReviews = [
    {
      id: "REV-2024-001",
      reviewerName: "Alice Johnson",
      reviewerEmail: "alice.johnson@email.com",
      providerName: "David Kimani",
      providerEmail: "david.kimani@email.com",
      service: "House Cleaning",
      bookingId: "BK-2024-001",
      rating: 5,
      title: "Excellent service!",
      content:
        "David did an amazing job cleaning our house. Very professional and thorough. Would definitely book again!",
      status: "published",
      reportCount: 0,
      createdAt: "2024-01-20",
      moderatedAt: null,
      moderatedBy: null,
    },
    {
      id: "REV-2024-002",
      reviewerName: "Grace Wanjiku",
      reviewerEmail: "grace.wanjiku@email.com",
      providerName: "Michael Ochieng",
      providerEmail: "michael.ochieng@email.com",
      service: "Massage Therapy",
      bookingId: "BK-2024-002",
      rating: 2,
      title: "Not satisfied with the service",
      content:
        "The massage was not as expected. The therapist arrived late and seemed unprepared. Very disappointing experience.",
      status: "reported",
      reportCount: 2,
      createdAt: "2024-01-18",
      moderatedAt: null,
      moderatedBy: null,
      reportReasons: ["Inappropriate content", "False information"],
    },
    {
      id: "REV-2024-003",
      reviewerName: "John Mwangi",
      reviewerEmail: "john.mwangi@email.com",
      providerName: "Sarah Njeri",
      providerEmail: "sarah.njeri@email.com",
      service: "Personal Training",
      bookingId: "BK-2024-003",
      rating: 4,
      title: "Good workout session",
      content:
        "Sarah is a knowledgeable trainer. The session was effective and she provided good guidance. Would recommend.",
      status: "published",
      reportCount: 0,
      createdAt: "2024-01-16",
      moderatedAt: "2024-01-17",
      moderatedBy: "Admin User",
    },
    {
      id: "REV-2024-004",
      reviewerName: "Mary Akinyi",
      reviewerEmail: "mary.akinyi@email.com",
      providerName: "Peter Kamau",
      providerEmail: "peter.kamau@email.com",
      service: "Hair Styling",
      bookingId: "BK-2024-004",
      rating: 1,
      title: "Terrible experience",
      content: "This review contains inappropriate language and personal attacks against the service provider.",
      status: "pending",
      reportCount: 3,
      createdAt: "2024-01-15",
      moderatedAt: null,
      moderatedBy: null,
      reportReasons: ["Inappropriate language", "Personal attack", "Spam"],
    },
  ]

  const filteredReviews = mockReviews.filter((review) => {
    const matchesSearch =
      review.reviewerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.providerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || review.status === statusFilter
    const matchesRating = ratingFilter === "all" || review.rating.toString() === ratingFilter

    return matchesSearch && matchesStatus && matchesRating
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "published":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Published</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
      case "reported":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Reported</Badge>
      case "hidden":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Hidden</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className={`w-4 h-4 ${star <= rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
        ))}
        <span className="text-sm font-medium ml-1">{rating}</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Review Moderation</h1>
        <p className="text-slate-600 mt-2">Monitor and moderate user reviews and ratings</p>
      </div>

      {/* Review Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Reviews</CardTitle>
            <MessageSquare className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">1,247</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">+23 this week</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Pending Review</CardTitle>
            <Flag className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">8</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Needs attention</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Reported Reviews</CardTitle>
            <X className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">5</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Requires action</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">4.3</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Good quality</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Search & Filter Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search by reviewer, provider, service, or content..."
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
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="reported">Reported</SelectItem>
                <SelectItem value="hidden">Hidden</SelectItem>
              </SelectContent>
            </Select>
            <Select value={ratingFilter} onValueChange={setRatingFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Ratings</SelectItem>
                <SelectItem value="5">5 Stars</SelectItem>
                <SelectItem value="4">4 Stars</SelectItem>
                <SelectItem value="3">3 Stars</SelectItem>
                <SelectItem value="2">2 Stars</SelectItem>
                <SelectItem value="1">1 Star</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Reviews Table */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Reviews ({filteredReviews.length})</CardTitle>
          <CardDescription>All user reviews with moderation status and actions</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Review</TableHead>
                <TableHead>Reviewer</TableHead>
                <TableHead>Provider</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Reports</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReviews.map((review) => (
                <TableRow key={review.id}>
                  <TableCell>
                    <div className="max-w-xs">
                      <div className="font-medium text-slate-900 truncate">{review.title}</div>
                      <div className="text-sm text-slate-500 truncate">{review.content}</div>
                      <div className="text-xs text-slate-400 mt-1">{review.id}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium text-slate-900">{review.reviewerName}</div>
                      <div className="text-sm text-slate-500">{review.reviewerEmail}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium text-slate-900">{review.providerName}</div>
                      <div className="text-sm text-slate-500">{review.providerEmail}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{review.service}</TableCell>
                  <TableCell>{renderStars(review.rating)}</TableCell>
                  <TableCell>{getStatusBadge(review.status)}</TableCell>
                  <TableCell>
                    {review.reportCount > 0 ? (
                      <Badge variant="outline" className="border-red-200 text-red-800">
                        {review.reportCount} reports
                      </Badge>
                    ) : (
                      <span className="text-sm text-slate-400">None</span>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">{review.createdAt}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => setSelectedReview(review)}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {review.status === "pending" && (
                          <>
                            <DropdownMenuItem className="text-green-600">
                              <Check className="mr-2 h-4 w-4" />
                              Approve Review
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <X className="mr-2 h-4 w-4" />
                              Reject Review
                            </DropdownMenuItem>
                          </>
                        )}
                        {review.status === "published" && isAdmin && (
                          <DropdownMenuItem className="text-red-600">
                            <X className="mr-2 h-4 w-4" />
                            Hide Review
                          </DropdownMenuItem>
                        )}
                        {review.status === "reported" && (
                          <DropdownMenuItem className="text-blue-600">
                            <Flag className="mr-2 h-4 w-4" />
                            Mark as Reviewed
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

      {/* Review Details Modal */}
      <Dialog open={!!selectedReview} onOpenChange={() => setSelectedReview(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Review Details - {selectedReview?.id}</DialogTitle>
            <DialogDescription>Complete information about this review and moderation actions</DialogDescription>
          </DialogHeader>
          {selectedReview && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Review Information</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">ID:</span> {selectedReview.id}
                    </div>
                    <div>
                      <span className="text-slate-500">Booking:</span> {selectedReview.bookingId}
                    </div>
                    <div>
                      <span className="text-slate-500">Service:</span> {selectedReview.service}
                    </div>
                    <div>
                      <span className="text-slate-500">Rating:</span> {renderStars(selectedReview.rating)}
                    </div>
                    <div>
                      <span className="text-slate-500">Status:</span> {getStatusBadge(selectedReview.status)}
                    </div>
                    <div>
                      <span className="text-slate-500">Created:</span> {selectedReview.createdAt}
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Participants</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">Reviewer:</span> {selectedReview.reviewerName}
                    </div>
                    <div>
                      <span className="text-slate-500">Email:</span> {selectedReview.reviewerEmail}
                    </div>
                    <div>
                      <span className="text-slate-500">Provider:</span> {selectedReview.providerName}
                    </div>
                    <div>
                      <span className="text-slate-500">Provider Email:</span> {selectedReview.providerEmail}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-slate-900 mb-3">Review Content</h4>
                <div className="space-y-3">
                  <div>
                    <span className="text-slate-500 text-sm">Title:</span>
                    <p className="font-medium mt-1">{selectedReview.title}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 text-sm">Content:</span>
                    <p className="mt-1 text-sm leading-relaxed">{selectedReview.content}</p>
                  </div>
                </div>
              </div>

              {selectedReview.reportCount > 0 && (
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Report Information</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">Report Count:</span> {selectedReview.reportCount}
                    </div>
                    {selectedReview.reportReasons && (
                      <div>
                        <span className="text-slate-500">Reasons:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedReview.reportReasons.map((reason: string, index: number) => (
                            <Badge key={index} variant="outline" className="text-xs border-red-200 text-red-800">
                              {reason}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {selectedReview.moderatedAt && (
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Moderation History</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">Moderated At:</span> {selectedReview.moderatedAt}
                    </div>
                    <div>
                      <span className="text-slate-500">Moderated By:</span> {selectedReview.moderatedBy}
                    </div>
                  </div>
                </div>
              )}

              {isAdmin && (
                <div className="flex space-x-3 pt-4 border-t">
                  {selectedReview.status === "pending" && (
                    <>
                      <Button className="bg-green-600 hover:bg-green-700">
                        <Check className="w-4 h-4 mr-2" />
                        Approve Review
                      </Button>
                      <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50">
                        <X className="w-4 h-4 mr-2" />
                        Reject Review
                      </Button>
                    </>
                  )}
                  {selectedReview.status === "reported" && (
                    <Button variant="outline">
                      <Flag className="w-4 h-4 mr-2" />
                      Mark as Reviewed
                    </Button>
                  )}
                  {selectedReview.status === "published" && (
                    <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50">
                      <X className="w-4 h-4 mr-2" />
                      Hide Review
                    </Button>
                  )}
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
