"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Camera, Eye, EyeOff, Download, Upload, Edit3, Check, X } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { useApp, useProfileData } from "@/contexts/app-context"

export function ProfilePage() {
  const { state, actions } = useApp()
  const profileData = useProfileData()
  const [showPasswords, setShowPasswords] = useState(false)
  const [isEditing, setIsEditing] = useState(false)

  // Ensure security data exists with default values
  const securityData = profileData.security || {
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  }

  const handleInputChange = (section: keyof any, field: string, value: any) => {
    actions.updateProfileSection(section, { [field]: value })
  }

  const handleSave = () => {
    actions.saveToLocalStorage()
    setIsEditing(false)
    // Show success notification
  }

  const exportProfile = () => {
    actions.exportData()
  }

  const importProfile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target?.result as string)
        actions.importData(importedData)
      } catch (error) {
        console.error("Error importing profile:", error)
        alert("Error importing profile. Please check the file format.")
      }
    }
    reader.readAsText(file)
  }

  const handleSkillsChange = (skills: string) => {
    const skillsArray = skills
      .split(",")
      .map((skill) => skill.trim())
      .filter((skill) => skill)
    handleInputChange("professional", "skills", skillsArray)
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
            Profile Settings
          </h1>
          <p className="text-lg text-slate-600">Manage your account settings and preferences</p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={exportProfile}
            className="rounded-xl hover-lift glass-card border-white/20 bg-transparent"
          >
            <Download className="mr-2 h-4 w-4" />
            Export Profile
          </Button>
          <div className="relative">
            <input
              type="file"
              accept=".json"
              onChange={importProfile}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <Button variant="outline" className="rounded-xl hover-lift glass-card border-white/20 bg-transparent">
              <Upload className="mr-2 h-4 w-4" />
              Import Profile
            </Button>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <Card className="glass-card border-white/20 rounded-2xl overflow-hidden">
        <CardHeader className="pb-6">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-xl font-semibold text-slate-900">Personal Information</CardTitle>
              <CardDescription className="text-slate-600">
                Update your personal details and contact information
              </CardDescription>
            </div>
            <Button variant="outline" onClick={() => setIsEditing(!isEditing)} className="rounded-xl hover-lift">
              {isEditing ? (
                <>
                  <X className="mr-2 h-4 w-4" />
                  Cancel
                </>
              ) : (
                <>
                  <Edit3 className="mr-2 h-4 w-4" />
                  Edit
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Avatar Section */}
          <div className="flex items-center space-x-6">
            <div className="relative">
              <Avatar className="h-24 w-24 ring-4 ring-white shadow-lg">
                <AvatarImage src={profileData.personalInfo.avatar || "/placeholder.svg"} alt="Profile" />
                <AvatarFallback className="text-xl font-semibold bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                  {profileData.personalInfo.firstName[0]}
                  {profileData.personalInfo.lastName[0]}
                </AvatarFallback>
              </Avatar>
              {isEditing && (
                <Button
                  size="icon"
                  className="absolute -bottom-2 -right-2 rounded-full h-8 w-8 bg-white shadow-lg hover:shadow-xl"
                  variant="outline"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              )}
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-semibold text-slate-900">
                {profileData.personalInfo.firstName} {profileData.personalInfo.lastName}
              </h3>
              <p className="text-slate-600">{profileData.professional.title}</p>
              <p className="text-sm text-slate-500">{profileData.personalInfo.location}</p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <Label htmlFor="firstName" className="text-sm font-semibold text-slate-700">
                First Name
              </Label>
              <Input
                id="firstName"
                value={profileData.personalInfo.firstName}
                onChange={(e) => handleInputChange("personalInfo", "firstName", e.target.value)}
                disabled={!isEditing}
                className="bg-white/50 border-white/20 rounded-xl h-12 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="lastName" className="text-sm font-semibold text-slate-700">
                Last Name
              </Label>
              <Input
                id="lastName"
                value={profileData.personalInfo.lastName}
                onChange={(e) => handleInputChange("personalInfo", "lastName", e.target.value)}
                disabled={!isEditing}
                className="bg-white/50 border-white/20 rounded-xl h-12 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="email" className="text-sm font-semibold text-slate-700">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={profileData.personalInfo.email}
                onChange={(e) => handleInputChange("personalInfo", "email", e.target.value)}
                disabled={!isEditing}
                className="bg-white/50 border-white/20 rounded-xl h-12 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="phone" className="text-sm font-semibold text-slate-700">
                Phone
              </Label>
              <Input
                id="phone"
                value={profileData.personalInfo.phone}
                onChange={(e) => handleInputChange("personalInfo", "phone", e.target.value)}
                disabled={!isEditing}
                className="bg-white/50 border-white/20 rounded-xl h-12 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="location" className="text-sm font-semibold text-slate-700">
                Location
              </Label>
              <Input
                id="location"
                value={profileData.personalInfo.location}
                onChange={(e) => handleInputChange("personalInfo", "location", e.target.value)}
                disabled={!isEditing}
                className="bg-white/50 border-white/20 rounded-xl h-12 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="website" className="text-sm font-semibold text-slate-700">
                Website
              </Label>
              <Input
                id="website"
                value={profileData.personalInfo.website}
                onChange={(e) => handleInputChange("personalInfo", "website", e.target.value)}
                disabled={!isEditing}
                className="bg-white/50 border-white/20 rounded-xl h-12 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="bio" className="text-sm font-semibold text-slate-700">
              Bio
            </Label>
            <Textarea
              id="bio"
              value={profileData.personalInfo.bio}
              onChange={(e) => handleInputChange("personalInfo", "bio", e.target.value)}
              disabled={!isEditing}
              rows={4}
              placeholder="Tell us about yourself..."
              className="bg-white/50 border-white/20 rounded-xl disabled:bg-slate-50 disabled:text-slate-600 resize-none"
            />
          </div>

          {isEditing && (
            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleSave}
                className="rounded-xl bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
              >
                <Check className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(false)} className="rounded-xl">
                Cancel
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Professional Information */}
      <Card className="glass-card border-white/20 rounded-2xl overflow-hidden">
        <CardHeader className="pb-6">
          <CardTitle className="text-xl font-semibold text-slate-900">Professional Information</CardTitle>
          <CardDescription className="text-slate-600">Your professional details and expertise</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <Label htmlFor="title" className="text-sm font-semibold text-slate-700">
                Professional Title
              </Label>
              <Input
                id="title"
                value={profileData.professional.title}
                onChange={(e) => handleInputChange("professional", "title", e.target.value)}
                disabled={!isEditing}
                className="bg-white/50 border-white/20 rounded-xl h-12 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="hourlyRate" className="text-sm font-semibold text-slate-700">
                Hourly Rate ($)
              </Label>
              <Input
                id="hourlyRate"
                type="number"
                value={profileData.professional.hourlyRate}
                onChange={(e) => handleInputChange("professional", "hourlyRate", Number.parseInt(e.target.value))}
                disabled={!isEditing}
                className="bg-white/50 border-white/20 rounded-xl h-12 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="experience" className="text-sm font-semibold text-slate-700">
                Experience
              </Label>
              <Input
                id="experience"
                value={profileData.professional.experience}
                onChange={(e) => handleInputChange("professional", "experience", e.target.value)}
                disabled={!isEditing}
                className="bg-white/50 border-white/20 rounded-xl h-12 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="availability" className="text-sm font-semibold text-slate-700">
                Availability
              </Label>
              <Input
                id="availability"
                value={profileData.professional.availability}
                onChange={(e) => handleInputChange("professional", "availability", e.target.value)}
                disabled={!isEditing}
                className="bg-white/50 border-white/20 rounded-xl h-12 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>
          </div>

          <div className="space-y-4">
            <Label htmlFor="skills" className="text-sm font-semibold text-slate-700">
              Skills
            </Label>
            {isEditing ? (
              <Input
                id="skills"
                value={profileData.professional.skills.join(", ")}
                onChange={(e) => handleSkillsChange(e.target.value)}
                placeholder="React, Node.js, TypeScript..."
                className="bg-white/50 border-white/20 rounded-xl h-12"
              />
            ) : (
              <div className="flex flex-wrap gap-2">
                {profileData.professional.skills.map((skill, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="rounded-lg px-3 py-1 bg-blue-100 text-blue-700 border border-blue-200"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card className="glass-card border-white/20 rounded-2xl overflow-hidden">
        <CardHeader className="pb-6">
          <CardTitle className="text-xl font-semibold text-slate-900">Preferences</CardTitle>
          <CardDescription className="text-slate-600">Customize your account preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 rounded-xl bg-white/30">
            <div className="space-y-1">
              <Label className="text-sm font-semibold text-slate-900">Email Notifications</Label>
              <p className="text-sm text-slate-600">Receive email notifications for important updates</p>
            </div>
            <Switch
              checked={profileData.preferences.emailNotifications}
              onCheckedChange={(checked) => handleInputChange("preferences", "emailNotifications", checked)}
            />
          </div>
          <Separator className="bg-slate-200" />
          <div className="flex items-center justify-between p-4 rounded-xl bg-white/30">
            <div className="space-y-1">
              <Label className="text-sm font-semibold text-slate-900">Project Updates</Label>
              <p className="text-sm text-slate-600">Get notified about project status changes</p>
            </div>
            <Switch
              checked={profileData.preferences.projectUpdates}
              onCheckedChange={(checked) => handleInputChange("preferences", "projectUpdates", checked)}
            />
          </div>
          <Separator className="bg-slate-200" />
          <div className="flex items-center justify-between p-4 rounded-xl bg-white/30">
            <div className="space-y-1">
              <Label className="text-sm font-semibold text-slate-900">Marketing Emails</Label>
              <p className="text-sm text-slate-600">Receive emails about new features and tips</p>
            </div>
            <Switch
              checked={profileData.preferences.marketingEmails}
              onCheckedChange={(checked) => handleInputChange("preferences", "marketingEmails", checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card className="glass-card border-white/20 rounded-2xl overflow-hidden">
        <CardHeader className="pb-6">
          <CardTitle className="text-xl font-semibold text-slate-900">Security</CardTitle>
          <CardDescription className="text-slate-600">Update your password and security settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="currentPassword" className="text-sm font-semibold text-slate-700">
              Current Password
            </Label>
            <div className="relative">
              <Input
                id="currentPassword"
                type={showPasswords ? "text" : "password"}
                value={securityData.currentPassword}
                onChange={(e) => handleInputChange("security", "currentPassword", e.target.value)}
                placeholder="Enter current password"
                className="bg-white/50 border-white/20 rounded-xl h-12 pr-12"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg"
                onClick={() => setShowPasswords(!showPasswords)}
              >
                {showPasswords ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          <div className="space-y-3">
            <Label htmlFor="newPassword" className="text-sm font-semibold text-slate-700">
              New Password
            </Label>
            <Input
              id="newPassword"
              type={showPasswords ? "text" : "password"}
              value={securityData.newPassword}
              onChange={(e) => handleInputChange("security", "newPassword", e.target.value)}
              placeholder="Enter new password"
              className="bg-white/50 border-white/20 rounded-xl h-12"
            />
          </div>
          <div className="space-y-3">
            <Label htmlFor="confirmPassword" className="text-sm font-semibold text-slate-700">
              Confirm New Password
            </Label>
            <Input
              id="confirmPassword"
              type={showPasswords ? "text" : "password"}
              value={securityData.confirmPassword}
              onChange={(e) => handleInputChange("security", "confirmPassword", e.target.value)}
              placeholder="Confirm new password"
              className="bg-white/50 border-white/20 rounded-xl h-12"
            />
          </div>
          <Button variant="outline" className="rounded-xl hover-lift bg-transparent">
            Update Password
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
