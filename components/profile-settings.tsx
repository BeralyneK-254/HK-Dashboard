"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/hooks/use-toast"
import {
  User,
  Mail,
  Phone,
  Shield,
  Bell,
  Lock,
  Eye,
  EyeOff,
  Camera,
  Save,
  RefreshCw,
  Settings,
  Globe,
  Moon,
  Sun,
  Smartphone,
  HeadphonesIcon,
  MapPin,
  Building,
} from "lucide-react"

interface ProfileSettingsProps {
  user: {
    id: number
    name: string
    email: string
    role: number
    roleName: string
  }
  isOpen: boolean
  onClose: () => void
  onUserUpdate: (user: any) => void
}

export function ProfileSettings({ user, isOpen, onClose, onUserUpdate }: ProfileSettingsProps) {
  const [activeTab, setActiveTab] = useState("profile")
  const [isLoading, setIsLoading] = useState(false)
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const isAdmin = user.role === 1
  const isCustomerCare = user.role === 2

  // Profile form state
  const [profileData, setProfileData] = useState({
    firstName: user.name.split(" ")[0] || "",
    lastName: user.name.split(" ")[1] || "",
    email: user.email,
    phone: "+254712345678",
    department: isAdmin ? "Administration" : "Customer Support",
    jobTitle: isAdmin ? "System Administrator" : "Customer Care Specialist",
    location: "Nairobi, Kenya",
    bio: isAdmin
      ? "Experienced system administrator managing the HookUp platform infrastructure and operations."
      : "Dedicated customer support specialist helping users with their booking and service needs.",
    timezone: "Africa/Nairobi",
    language: "English",
  })

  // Security settings state
  const [securitySettings, setSecuritySettings] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactorEnabled: false,
    sessionTimeout: "30",
    loginNotifications: true,
    securityAlerts: true,
  })

  // Notification settings state
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    bookingAlerts: true,
    systemAlerts: isAdmin,
    weeklyReports: isAdmin,
    userActivityAlerts: true,
    securityAlerts: true,
    marketingEmails: false,
  })

  // Preferences state
  const [preferences, setPreferences] = useState({
    theme: "light",
    language: "en",
    dateFormat: "DD/MM/YYYY",
    timeFormat: "24h",
    currency: "KSH",
    dashboardLayout: "default",
    autoRefresh: true,
    compactMode: false,
  })

  const handleSaveProfile = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Update user data
      const updatedUser = {
        ...user,
        name: `${profileData.firstName} ${profileData.lastName}`,
        email: profileData.email,
      }

      // Call the parent update function
      onUserUpdate(updatedUser)

      toast({
        title: "Profile Updated",
        description: "Your profile has been updated successfully",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleChangePassword = async () => {
    if (securitySettings.newPassword !== securitySettings.confirmPassword) {
      toast({
        title: "Error",
        description: "New passwords do not match",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Clear password fields
      setSecuritySettings((prev) => ({
        ...prev,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      }))

      toast({
        title: "Password Updated",
        description: "Your password has been changed successfully",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to change password",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const getRoleIcon = () => {
    return isAdmin ? <Shield className="w-5 h-5" /> : <HeadphonesIcon className="w-5 h-5" />
  }

  const getRoleBadge = () => {
    return (
      <Badge className={`${isAdmin ? "bg-gradient-primary text-white" : "bg-gradient-secondary text-white"}`}>
        {getRoleIcon()}
        <span className="ml-1">{user.roleName}</span>
      </Badge>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader className="pb-4">
          <div className="flex items-center space-x-4">
            <Avatar className="w-16 h-16 border-4 border-primary-100">
              <AvatarImage src="/placeholder-user.jpg" alt={user.name} />
              <AvatarFallback className="bg-gradient-primary text-white text-xl font-bold">
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle className="text-2xl font-bold text-secondary-900">Profile Settings</DialogTitle>
              <DialogDescription className="text-secondary-600 mt-1">
                Manage your account settings and preferences
              </DialogDescription>
              <div className="mt-2">{getRoleBadge()}</div>
            </div>
          </div>
        </DialogHeader>

        <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="profile" className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Profile</span>
              </TabsTrigger>
              <TabsTrigger value="security" className="flex items-center space-x-2">
                <Lock className="w-4 h-4" />
                <span>Security</span>
              </TabsTrigger>
              <TabsTrigger value="notifications" className="flex items-center space-x-2">
                <Bell className="w-4 h-4" />
                <span>Notifications</span>
              </TabsTrigger>
              <TabsTrigger value="preferences" className="flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Preferences</span>
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="w-5 h-5 text-primary-600" />
                    <span>Personal Information</span>
                  </CardTitle>
                  <CardDescription>Update your personal details and contact information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Profile Picture */}
                  <div className="flex items-center space-x-6">
                    <Avatar className="w-24 h-24 border-4 border-primary-100">
                      <AvatarImage src="/placeholder-user.jpg" alt={user.name} />
                      <AvatarFallback className="bg-gradient-primary text-white text-2xl font-bold">
                        {user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <Button variant="outline" className="mb-2">
                        <Camera className="w-4 h-4 mr-2" />
                        Change Photo
                      </Button>
                      <p className="text-sm text-secondary-500">JPG, PNG or GIF. Max size 2MB.</p>
                    </div>
                  </div>

                  <Separator />

                  {/* Basic Information */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={profileData.firstName}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, firstName: e.target.value }))}
                        className="border-secondary-200 focus:border-primary-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={profileData.lastName}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, lastName: e.target.value }))}
                        className="border-secondary-200 focus:border-primary-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center space-x-2">
                        <Mail className="w-4 h-4" />
                        <span>Email Address</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, email: e.target.value }))}
                        className="border-secondary-200 focus:border-primary-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="flex items-center space-x-2">
                        <Phone className="w-4 h-4" />
                        <span>Phone Number</span>
                      </Label>
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, phone: e.target.value }))}
                        className="border-secondary-200 focus:border-primary-500"
                      />
                    </div>
                  </div>

                  {/* Work Information */}
                  <Separator />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="department" className="flex items-center space-x-2">
                        <Building className="w-4 h-4" />
                        <span>Department</span>
                      </Label>
                      <Input
                        id="department"
                        value={profileData.department}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, department: e.target.value }))}
                        className="border-secondary-200 focus:border-primary-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="jobTitle">Job Title</Label>
                      <Input
                        id="jobTitle"
                        value={profileData.jobTitle}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, jobTitle: e.target.value }))}
                        className="border-secondary-200 focus:border-primary-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="location" className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>Location</span>
                      </Label>
                      <Input
                        id="location"
                        value={profileData.location}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, location: e.target.value }))}
                        className="border-secondary-200 focus:border-primary-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <Select
                        value={profileData.timezone}
                        onValueChange={(value) => setProfileData((prev) => ({ ...prev, timezone: value }))}
                      >
                        <SelectTrigger className="border-secondary-200 focus:border-primary-500">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Africa/Nairobi">Africa/Nairobi (EAT)</SelectItem>
                          <SelectItem value="UTC">UTC</SelectItem>
                          <SelectItem value="America/New_York">America/New_York (EST)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, bio: e.target.value }))}
                      className="border-secondary-200 focus:border-primary-500 min-h-[100px]"
                      placeholder="Tell us about yourself..."
                    />
                  </div>

                  <div className="flex justify-end space-x-3">
                    <Button variant="outline" onClick={onClose}>
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSaveProfile}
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
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security" className="space-y-6">
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Lock className="w-5 h-5 text-primary-600" />
                    <span>Password & Security</span>
                  </CardTitle>
                  <CardDescription>Manage your password and security settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Change Password */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-secondary-900">Change Password</h4>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="currentPassword">Current Password</Label>
                        <div className="relative">
                          <Input
                            id="currentPassword"
                            type={showCurrentPassword ? "text" : "password"}
                            value={securitySettings.currentPassword}
                            onChange={(e) =>
                              setSecuritySettings((prev) => ({ ...prev, currentPassword: e.target.value }))
                            }
                            className="border-secondary-200 focus:border-primary-500 pr-10"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3"
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          >
                            {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="newPassword">New Password</Label>
                          <div className="relative">
                            <Input
                              id="newPassword"
                              type={showNewPassword ? "text" : "password"}
                              value={securitySettings.newPassword}
                              onChange={(e) =>
                                setSecuritySettings((prev) => ({ ...prev, newPassword: e.target.value }))
                              }
                              className="border-secondary-200 focus:border-primary-500 pr-10"
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="absolute right-0 top-0 h-full px-3"
                              onClick={() => setShowNewPassword(!showNewPassword)}
                            >
                              {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </Button>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="confirmPassword">Confirm New Password</Label>
                          <div className="relative">
                            <Input
                              id="confirmPassword"
                              type={showConfirmPassword ? "text" : "password"}
                              value={securitySettings.confirmPassword}
                              onChange={(e) =>
                                setSecuritySettings((prev) => ({ ...prev, confirmPassword: e.target.value }))
                              }
                              className="border-secondary-200 focus:border-primary-500 pr-10"
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="absolute right-0 top-0 h-full px-3"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </Button>
                          </div>
                        </div>
                      </div>
                      <Button
                        onClick={handleChangePassword}
                        disabled={isLoading}
                        className="bg-gradient-primary hover:bg-gradient-primary/90"
                      >
                        {isLoading ? (
                          <>
                            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                            Updating...
                          </>
                        ) : (
                          "Update Password"
                        )}
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  {/* Security Settings */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-secondary-900">Security Settings</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label>Two-Factor Authentication</Label>
                          <p className="text-sm text-secondary-500">Add an extra layer of security to your account</p>
                        </div>
                        <Switch
                          checked={securitySettings.twoFactorEnabled}
                          onCheckedChange={(checked) =>
                            setSecuritySettings((prev) => ({ ...prev, twoFactorEnabled: checked }))
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label>Login Notifications</Label>
                          <p className="text-sm text-secondary-500">Get notified when someone logs into your account</p>
                        </div>
                        <Switch
                          checked={securitySettings.loginNotifications}
                          onCheckedChange={(checked) =>
                            setSecuritySettings((prev) => ({ ...prev, loginNotifications: checked }))
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label>Security Alerts</Label>
                          <p className="text-sm text-secondary-500">Receive alerts about suspicious account activity</p>
                        </div>
                        <Switch
                          checked={securitySettings.securityAlerts}
                          onCheckedChange={(checked) =>
                            setSecuritySettings((prev) => ({ ...prev, securityAlerts: checked }))
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                        <Select
                          value={securitySettings.sessionTimeout}
                          onValueChange={(value) => setSecuritySettings((prev) => ({ ...prev, sessionTimeout: value }))}
                        >
                          <SelectTrigger className="w-48 border-secondary-200 focus:border-primary-500">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="15">15 minutes</SelectItem>
                            <SelectItem value="30">30 minutes</SelectItem>
                            <SelectItem value="60">1 hour</SelectItem>
                            <SelectItem value="120">2 hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="w-5 h-5 text-primary-600" />
                    <span>Notification Preferences</span>
                  </CardTitle>
                  <CardDescription>Choose how you want to be notified about important updates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-medium text-secondary-900">Communication Preferences</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="flex items-center space-x-2">
                            <Mail className="w-4 h-4" />
                            <span>Email Notifications</span>
                          </Label>
                          <p className="text-sm text-secondary-500">Receive notifications via email</p>
                        </div>
                        <Switch
                          checked={notificationSettings.emailNotifications}
                          onCheckedChange={(checked) =>
                            setNotificationSettings((prev) => ({ ...prev, emailNotifications: checked }))
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="flex items-center space-x-2">
                            <Smartphone className="w-4 h-4" />
                            <span>Push Notifications</span>
                          </Label>
                          <p className="text-sm text-secondary-500">Receive push notifications in your browser</p>
                        </div>
                        <Switch
                          checked={notificationSettings.pushNotifications}
                          onCheckedChange={(checked) =>
                            setNotificationSettings((prev) => ({ ...prev, pushNotifications: checked }))
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="flex items-center space-x-2">
                            <Phone className="w-4 h-4" />
                            <span>SMS Notifications</span>
                          </Label>
                          <p className="text-sm text-secondary-500">Receive important alerts via SMS</p>
                        </div>
                        <Switch
                          checked={notificationSettings.smsNotifications}
                          onCheckedChange={(checked) =>
                            setNotificationSettings((prev) => ({ ...prev, smsNotifications: checked }))
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h4 className="font-medium text-secondary-900">Activity Notifications</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label>Booking Alerts</Label>
                          <p className="text-sm text-secondary-500">New bookings, cancellations, and updates</p>
                        </div>
                        <Switch
                          checked={notificationSettings.bookingAlerts}
                          onCheckedChange={(checked) =>
                            setNotificationSettings((prev) => ({ ...prev, bookingAlerts: checked }))
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label>User Activity Alerts</Label>
                          <p className="text-sm text-secondary-500">
                            New user registrations and important user actions
                          </p>
                        </div>
                        <Switch
                          checked={notificationSettings.userActivityAlerts}
                          onCheckedChange={(checked) =>
                            setNotificationSettings((prev) => ({ ...prev, userActivityAlerts: checked }))
                          }
                        />
                      </div>
                      {isAdmin && (
                        <>
                          <div className="flex items-center justify-between">
                            <div className="space-y-1">
                              <Label>System Alerts</Label>
                              <p className="text-sm text-secondary-500">
                                System maintenance, errors, and performance alerts
                              </p>
                            </div>
                            <Switch
                              checked={notificationSettings.systemAlerts}
                              onCheckedChange={(checked) =>
                                setNotificationSettings((prev) => ({ ...prev, systemAlerts: checked }))
                              }
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="space-y-1">
                              <Label>Weekly Reports</Label>
                              <p className="text-sm text-secondary-500">
                                Weekly summary of platform activity and metrics
                              </p>
                            </div>
                            <Switch
                              checked={notificationSettings.weeklyReports}
                              onCheckedChange={(checked) =>
                                setNotificationSettings((prev) => ({ ...prev, weeklyReports: checked }))
                              }
                            />
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Preferences Tab */}
            <TabsContent value="preferences" className="space-y-6">
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Settings className="w-5 h-5 text-primary-600" />
                    <span>Dashboard Preferences</span>
                  </CardTitle>
                  <CardDescription>Customize your dashboard experience</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-medium text-secondary-900">Appearance</h4>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label>Theme</Label>
                          <Select
                            value={preferences.theme}
                            onValueChange={(value) => setPreferences((prev) => ({ ...prev, theme: value }))}
                          >
                            <SelectTrigger className="border-secondary-200 focus:border-primary-500">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="light">
                                <div className="flex items-center space-x-2">
                                  <Sun className="w-4 h-4" />
                                  <span>Light</span>
                                </div>
                              </SelectItem>
                              <SelectItem value="dark">
                                <div className="flex items-center space-x-2">
                                  <Moon className="w-4 h-4" />
                                  <span>Dark</span>
                                </div>
                              </SelectItem>
                              <SelectItem value="system">
                                <div className="flex items-center space-x-2">
                                  <Settings className="w-4 h-4" />
                                  <span>System</span>
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Language</Label>
                          <Select
                            value={preferences.language}
                            onValueChange={(value) => setPreferences((prev) => ({ ...prev, language: value }))}
                          >
                            <SelectTrigger className="border-secondary-200 focus:border-primary-500">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="en">
                                <div className="flex items-center space-x-2">
                                  <Globe className="w-4 h-4" />
                                  <span>English</span>
                                </div>
                              </SelectItem>
                              <SelectItem value="sw">Swahili</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-medium text-secondary-900">Format Settings</h4>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label>Date Format</Label>
                          <Select
                            value={preferences.dateFormat}
                            onValueChange={(value) => setPreferences((prev) => ({ ...prev, dateFormat: value }))}
                          >
                            <SelectTrigger className="border-secondary-200 focus:border-primary-500">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                              <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                              <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Time Format</Label>
                          <Select
                            value={preferences.timeFormat}
                            onValueChange={(value) => setPreferences((prev) => ({ ...prev, timeFormat: value }))}
                          >
                            <SelectTrigger className="border-secondary-200 focus:border-primary-500">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="12h">12 Hour</SelectItem>
                              <SelectItem value="24h">24 Hour</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Currency</Label>
                          <Select
                            value={preferences.currency}
                            onValueChange={(value) => setPreferences((prev) => ({ ...prev, currency: value }))}
                          >
                            <SelectTrigger className="border-secondary-200 focus:border-primary-500">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="KSH">KSH (Kenyan Shilling)</SelectItem>
                              <SelectItem value="USD">USD (US Dollar)</SelectItem>
                              <SelectItem value="EUR">EUR (Euro)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h4 className="font-medium text-secondary-900">Dashboard Settings</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label>Auto Refresh</Label>
                          <p className="text-sm text-secondary-500">Automatically refresh dashboard data</p>
                        </div>
                        <Switch
                          checked={preferences.autoRefresh}
                          onCheckedChange={(checked) => setPreferences((prev) => ({ ...prev, autoRefresh: checked }))}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label>Compact Mode</Label>
                          <p className="text-sm text-secondary-500">Show more information in less space</p>
                        </div>
                        <Switch
                          checked={preferences.compactMode}
                          onCheckedChange={(checked) => setPreferences((prev) => ({ ...prev, compactMode: checked }))}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3">
                    <Button variant="outline" onClick={onClose}>
                      Cancel
                    </Button>
                    <Button className="bg-gradient-primary hover:bg-gradient-primary/90">
                      <Save className="w-4 h-4 mr-2" />
                      Save Preferences
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  )
}
