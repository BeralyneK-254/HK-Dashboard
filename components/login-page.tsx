"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Eye, EyeOff, Shield } from "lucide-react"

interface LoginPageProps {
  onLogin: (userData: any) => void
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Mock authentication - replace with real API call
    setTimeout(() => {
      if (email === "admin@hookup.co.ke" && password === "admin123") {
        onLogin({
          id: 1,
          name: "Admin User",
          email: "admin@hookup.co.ke",
          role: 1,
          roleName: "Admin",
        })
      } else if (email === "support@hookup.co.ke" && password === "support123") {
        onLogin({
          id: 2,
          name: "Support Agent",
          email: "support@hookup.co.ke",
          role: 2,
          roleName: "Customer Care",
        })
      } else {
        setError("Invalid credentials. Try admin@hookup.co.ke/admin123 or support@hookup.co.ke/support123")
      }
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-tech flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-transparent to-primary-700/20"></div>
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-primary rounded-2xl mb-6 shadow-2xl">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">HookUp System</h1>
          <p className="text-primary-100 text-lg">Admin & Customer Care Portal</p>
        </div>

        <Card className="techco-card techco-shadow border-0">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-secondary-600">
              Enter your credentials to access the dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-secondary-700 font-medium">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@hookup.co.ke"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 border-secondary-200 focus:border-primary-500 focus:ring-primary-500/20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-secondary-700 font-medium">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-12 pr-12 border-secondary-200 focus:border-primary-500 focus:ring-primary-500/20"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-secondary-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-secondary-400" />
                    )}
                  </Button>
                </div>
              </div>

              {error && (
                <Alert className="border-accent-200 bg-accent-50">
                  <AlertDescription className="text-accent-800">{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="w-full h-12 techco-button text-white font-semibold text-lg border-0"
                disabled={isLoading}
              >
                {isLoading ? "Signing In..." : "Sign In"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <Button variant="link" className="text-primary-600 hover:text-primary-700">
                Forgot your password?
              </Button>
            </div>

            <div className="mt-6 p-4 bg-secondary-50 rounded-xl border border-secondary-100">
              <p className="text-xs text-secondary-600 mb-2 font-medium">Demo Credentials:</p>
              <div className="space-y-1">
                <p className="text-xs text-secondary-700 font-mono">Admin: admin@hookup.co.ke / admin123</p>
                <p className="text-xs text-secondary-700 font-mono">Support: support@hookup.co.ke / support123</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
