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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, MoreHorizontal, Eye, Check, X, DollarSign, TrendingUp, Wallet, CreditCard } from "lucide-react"

export function PaymentManagement() {
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("transactions")

  const mockTransactions = [
    {
      id: "TXN-2024-001",
      type: "booking_payment",
      amount: "KSh 3,500",
      fee: "KSh 350",
      netAmount: "KSh 3,150",
      from: "Alice Johnson",
      to: "David Kimani",
      bookingId: "BK-2024-001",
      status: "completed",
      method: "M-Pesa",
      date: "2024-01-20",
      description: "Payment for House Cleaning service",
    },
    {
      id: "TXN-2024-002",
      type: "withdrawal",
      amount: "KSh 15,000",
      fee: "KSh 150",
      netAmount: "KSh 14,850",
      from: "Platform Wallet",
      to: "Michael Ochieng",
      bookingId: null,
      status: "pending",
      method: "M-Pesa",
      date: "2024-01-21",
      description: "Provider withdrawal request",
    },
    {
      id: "TXN-2024-003",
      type: "bnb_fee",
      amount: "KSh 500",
      fee: "KSh 0",
      netAmount: "KSh 500",
      from: "Grace Wanjiku",
      to: "Platform",
      bookingId: null,
      status: "completed",
      method: "M-Pesa",
      date: "2024-01-18",
      description: "BnB registration fee",
    },
    {
      id: "TXN-2024-004",
      type: "refund",
      amount: "KSh 1,800",
      fee: "KSh 0",
      netAmount: "KSh 1,800",
      from: "Platform",
      to: "Mary Akinyi",
      bookingId: "BK-2024-004",
      status: "completed",
      method: "M-Pesa",
      date: "2024-01-22",
      description: "Refund for canceled booking",
    },
  ]

  const mockWithdrawals = [
    {
      id: "WD-2024-001",
      providerName: "Michael Ochieng",
      providerEmail: "michael.ochieng@email.com",
      amount: "KSh 15,000",
      fee: "KSh 150",
      netAmount: "KSh 14,850",
      phone: "+254745678901",
      status: "pending",
      requestDate: "2024-01-21",
      walletBalance: "KSh 25,000",
    },
    {
      id: "WD-2024-002",
      providerName: "Sarah Njeri",
      providerEmail: "sarah.njeri@email.com",
      amount: "KSh 8,500",
      fee: "KSh 85",
      netAmount: "KSh 8,415",
      phone: "+254756789012",
      status: "approved",
      requestDate: "2024-01-19",
      processedDate: "2024-01-20",
      walletBalance: "KSh 12,000",
    },
  ]

  const filteredTransactions = mockTransactions.filter((transaction) => {
    const matchesSearch =
      transaction.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.to.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = typeFilter === "all" || transaction.type === typeFilter

    return matchesSearch && matchesType
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
      case "approved":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Approved</Badge>
      case "rejected":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Rejected</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "booking_payment":
        return (
          <Badge variant="outline" className="border-blue-200 text-blue-800">
            Booking Payment
          </Badge>
        )
      case "withdrawal":
        return (
          <Badge variant="outline" className="border-purple-200 text-purple-800">
            Withdrawal
          </Badge>
        )
      case "bnb_fee":
        return (
          <Badge variant="outline" className="border-orange-200 text-orange-800">
            BnB Fee
          </Badge>
        )
      case "refund":
        return (
          <Badge variant="outline" className="border-gray-200 text-gray-800">
            Refund
          </Badge>
        )
      default:
        return <Badge variant="outline">{type}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Payment & Revenue Management</h1>
        <p className="text-slate-600 mt-2">Monitor transactions, manage withdrawals, and track platform revenue</p>
      </div>

      {/* Revenue Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">KSh 2.4M</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">+15.3%</Badge>
              <span className="text-xs text-slate-500">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Platform Fees</CardTitle>
            <TrendingUp className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">KSh 240K</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">+12.1%</Badge>
              <span className="text-xs text-slate-500">commission earned</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Pending Withdrawals</CardTitle>
            <Wallet className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">KSh 45K</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">8 requests</Badge>
              <span className="text-xs text-slate-500">awaiting approval</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Processed Today</CardTitle>
            <CreditCard className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">KSh 18K</div>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">24 transactions</Badge>
              <span className="text-xs text-slate-500">completed</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg w-fit">
        <Button
          variant={activeTab === "transactions" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("transactions")}
          className={activeTab === "transactions" ? "bg-white shadow-sm" : ""}
        >
          Transaction Log
        </Button>
        <Button
          variant={activeTab === "withdrawals" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("withdrawals")}
          className={activeTab === "withdrawals" ? "bg-white shadow-sm" : ""}
        >
          Withdrawal Requests
        </Button>
      </div>

      {activeTab === "transactions" && (
        <>
          {/* Transaction Filters */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle>Search & Filter Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                      placeholder="Search by transaction ID, user, or description..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="booking_payment">Booking Payments</SelectItem>
                    <SelectItem value="withdrawal">Withdrawals</SelectItem>
                    <SelectItem value="bnb_fee">BnB Fees</SelectItem>
                    <SelectItem value="refund">Refunds</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Transactions Table */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle>Transactions ({filteredTransactions.length})</CardTitle>
              <CardDescription>Complete transaction history with fees and status</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>From</TableHead>
                    <TableHead>To</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Fee</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-medium">{transaction.id}</TableCell>
                      <TableCell>{getTypeBadge(transaction.type)}</TableCell>
                      <TableCell className="text-sm">{transaction.from}</TableCell>
                      <TableCell className="text-sm">{transaction.to}</TableCell>
                      <TableCell className="font-medium">{transaction.amount}</TableCell>
                      <TableCell className="text-sm text-slate-600">{transaction.fee}</TableCell>
                      <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                      <TableCell className="text-sm text-slate-600">{transaction.date}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => setSelectedTransaction(transaction)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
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
        </>
      )}

      {activeTab === "withdrawals" && (
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Withdrawal Requests ({mockWithdrawals.length})</CardTitle>
            <CardDescription>Manage provider withdrawal requests and M-Pesa transfers</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Request ID</TableHead>
                  <TableHead>Provider</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Fee</TableHead>
                  <TableHead>Net Amount</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Request Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockWithdrawals.map((withdrawal) => (
                  <TableRow key={withdrawal.id}>
                    <TableCell className="font-medium">{withdrawal.id}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium text-slate-900">{withdrawal.providerName}</div>
                        <div className="text-sm text-slate-500">{withdrawal.providerEmail}</div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{withdrawal.amount}</TableCell>
                    <TableCell className="text-sm text-slate-600">{withdrawal.fee}</TableCell>
                    <TableCell className="font-medium text-green-600">{withdrawal.netAmount}</TableCell>
                    <TableCell className="text-sm">{withdrawal.phone}</TableCell>
                    <TableCell>{getStatusBadge(withdrawal.status)}</TableCell>
                    <TableCell className="text-sm text-slate-600">{withdrawal.requestDate}</TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        {withdrawal.status === "pending" && (
                          <>
                            <Button size="sm" className="bg-green-600 hover:bg-green-700">
                              <Check className="w-4 h-4 mr-1" />
                              Approve
                            </Button>
                            <Button size="sm" variant="outline" className="border-red-200 text-red-600 hover:bg-red-50">
                              <X className="w-4 h-4 mr-1" />
                              Reject
                            </Button>
                          </>
                        )}
                        {withdrawal.status === "approved" && (
                          <Badge className="bg-blue-100 text-blue-800">Processed {withdrawal.processedDate}</Badge>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Transaction Details Modal */}
      <Dialog open={!!selectedTransaction} onOpenChange={() => setSelectedTransaction(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Transaction Details - {selectedTransaction?.id}</DialogTitle>
            <DialogDescription>Complete information about this transaction</DialogDescription>
          </DialogHeader>
          {selectedTransaction && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Transaction Information</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">ID:</span> {selectedTransaction.id}
                    </div>
                    <div>
                      <span className="text-slate-500">Type:</span> {getTypeBadge(selectedTransaction.type)}
                    </div>
                    <div>
                      <span className="text-slate-500">Status:</span> {getStatusBadge(selectedTransaction.status)}
                    </div>
                    <div>
                      <span className="text-slate-500">Method:</span> {selectedTransaction.method}
                    </div>
                    <div>
                      <span className="text-slate-500">Date:</span> {selectedTransaction.date}
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Amount Breakdown</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-slate-500">Gross Amount:</span> {selectedTransaction.amount}
                    </div>
                    <div>
                      <span className="text-slate-500">Platform Fee:</span> {selectedTransaction.fee}
                    </div>
                    <div>
                      <span className="text-slate-500">Net Amount:</span>{" "}
                      <span className="font-medium text-green-600">{selectedTransaction.netAmount}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-slate-900 mb-3">Transaction Details</h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-slate-500">From:</span> {selectedTransaction.from}
                  </div>
                  <div>
                    <span className="text-slate-500">To:</span> {selectedTransaction.to}
                  </div>
                  {selectedTransaction.bookingId && (
                    <div>
                      <span className="text-slate-500">Related Booking:</span> {selectedTransaction.bookingId}
                    </div>
                  )}
                  <div>
                    <span className="text-slate-500">Description:</span> {selectedTransaction.description}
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
