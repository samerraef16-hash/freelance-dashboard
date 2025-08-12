"use client"

import type React from "react"
import { useRef } from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DollarSign,
  Briefcase,
  Clock,
  TrendingUp,
  User,
  Download,
  Upload,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Pie,
  PieChart,
  Cell,
  Area,
  AreaChart,
} from "recharts"
import { useApp, useDashboardData } from "@/contexts/app-context"

const monthlyEarnings = [
  { month: "Jan", earnings: 4500, growth: 12 },
  { month: "Feb", earnings: 3200, growth: -8 },
  { month: "Mar", earnings: 5800, growth: 25 },
  { month: "Apr", earnings: 4200, growth: -5 },
  { month: "May", earnings: 6100, growth: 18 },
  { month: "Jun", earnings: 5500, growth: 8 },
]

const taskTypes = [
  { name: "Web Development", value: 45, color: "#3b82f6" },
  { name: "Design", value: 25, color: "#10b981" },
  { name: "Consulting", value: 20, color: "#f59e0b" },
  { name: "Other", value: 10, color: "#ef4444" },
]

const recentActivities = [
  {
    id: 1,
    type: "project_completed",
    title: "E-commerce Website",
    client: "TechCorp Inc.",
    time: "2 hours ago",
    status: "completed",
    amount: "$8,500",
  },
  {
    id: 2,
    type: "payment_received",
    title: "Payment received",
    client: "StartupXYZ",
    amount: "$2,500",
    time: "5 hours ago",
    status: "success",
  },
  {
    id: 3,
    type: "project_started",
    title: "Mobile App Design",
    client: "InnovateLab",
    time: "1 day ago",
    status: "in_progress",
    amount: "$12,000",
  },
  {
    id: 4,
    type: "deadline_approaching",
    title: "Logo Design",
    client: "BrandCo",
    time: "2 days ago",
    status: "warning",
    amount: "$1,200",
  },
]

export function OverviewPage() {
  const { state, actions } = useApp()
  const dashboardData = useDashboardData()

  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const exportData = () => {
    actions.exportData()
  }

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const text = (e.target?.result as string) || ""
        if (!text.trim()) {
          alert("Empty file. Please select a valid JSON export.")
          return
        }
        const importedData = JSON.parse(text)
        actions.importData(importedData)
      } catch (error) {
        console.error("Error importing data:", error)
        alert("Error importing data. Please check the file format.")
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
            Dashboard Overview
          </h1>
          <p className="text-lg text-slate-600">Welcome back! Here's what's happening with your freelance business.</p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={exportData}
            className="rounded-xl hover-lift glass-card border-white/20 bg-transparent"
          >
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
          <div className="relative">
            <input
              ref={fileInputRef}
              type="file"
              id="import-json"
              accept="application/json,.json"
              className="hidden"
              onChange={(event) => {
                importData(event)
                // allow re-importing the same file
                if (fileInputRef.current) fileInputRef.current.value = ""
              }}
            />
            <Button
              variant="outline"
              className="rounded-xl hover-lift glass-card border-white/20 bg-transparent"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="mr-2 h-4 w-4" />
              Import Data
            </Button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glass-card border-white/20 rounded-2xl hover-lift overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-slate-600">Total Projects</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <Briefcase className="h-5 w-5 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-3xl font-bold text-slate-900">{dashboardData.totalProjects}</div>
            <div className="flex items-center text-sm">
              <ArrowUpRight className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">+3</span>
              <span className="text-slate-500 ml-1">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20 rounded-2xl hover-lift overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-slate-600">Total Earnings</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-green-100 flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-3xl font-bold text-slate-900">${dashboardData.totalEarnings.toLocaleString()}</div>
            <div className="flex items-center text-sm">
              <ArrowUpRight className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">+12%</span>
              <span className="text-slate-500 ml-1">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20 rounded-2xl hover-lift overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-slate-600">Tasks Due</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-orange-100 flex items-center justify-center">
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-3xl font-bold text-slate-900">{dashboardData.tasksDue}</div>
            <div className="flex items-center text-sm">
              <ArrowDownRight className="h-4 w-4 text-orange-600 mr-1" />
              <span className="text-orange-600 font-medium">Due this week</span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20 rounded-2xl hover-lift overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold text-slate-600">Active Clients</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-purple-100 flex items-center justify-center">
              <User className="h-5 w-5 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-3xl font-bold text-slate-900">{dashboardData.activeClients}</div>
            <div className="flex items-center text-sm">
              <ArrowUpRight className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-green-600 font-medium">+2</span>
              <span className="text-slate-500 ml-1">new this month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-8 lg:grid-cols-2">
        <Card className="glass-card border-white/20 rounded-2xl overflow-hidden">
          <CardHeader className="pb-6">
            <CardTitle className="text-xl font-semibold text-slate-900">Monthly Earnings</CardTitle>
            <CardDescription className="text-slate-600">Your earnings over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={monthlyEarnings}>
                <defs>
                  <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip
                  formatter={(value) => [`$${value}`, "Earnings"]}
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="earnings"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fill="url(#earningsGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20 rounded-2xl overflow-hidden">
          <CardHeader className="pb-6">
            <CardTitle className="text-xl font-semibold text-slate-900">Task Distribution</CardTitle>
            <CardDescription className="text-slate-600">Breakdown of your work by type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col lg:flex-row items-center gap-6">
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={taskTypes}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {taskTypes.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [`${value}%`, "Percentage"]}
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.9)",
                      border: "none",
                      borderRadius: "12px",
                      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-3">
                {taskTypes.map((type) => (
                  <div key={type.name} className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: type.color }} />
                    <span className="text-sm font-medium text-slate-700">{type.name}</span>
                    <span className="text-sm text-slate-500 ml-auto">{type.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="glass-card border-white/20 rounded-2xl overflow-hidden">
        <CardHeader className="pb-6">
          <CardTitle className="text-xl font-semibold text-slate-900">Recent Activity</CardTitle>
          <CardDescription className="text-slate-600">Latest updates from your projects and clients</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center space-x-4 p-4 rounded-xl hover:bg-white/50 transition-colors"
              >
                <div className="flex-shrink-0">
                  {activity.type === "project_completed" && (
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-green-600" />
                    </div>
                  )}
                  {activity.type === "payment_received" && (
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <DollarSign className="w-5 h-5 text-blue-600" />
                    </div>
                  )}
                  {activity.type === "project_started" && (
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-purple-600" />
                    </div>
                  )}
                  {activity.type === "deadline_approaching" && (
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      <Clock className="w-5 h-5 text-orange-600" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900">{activity.title}</p>
                  <p className="text-sm text-slate-600">
                    {activity.client} {activity.amount && `• ${activity.amount}`}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="text-sm text-slate-500">{activity.time}</div>
                  <Badge
                    variant={
                      activity.status === "completed"
                        ? "default"
                        : activity.status === "success"
                          ? "default"
                          : activity.status === "warning"
                            ? "secondary"
                            : "outline"
                    }
                    className="rounded-lg"
                  >
                    {activity.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
