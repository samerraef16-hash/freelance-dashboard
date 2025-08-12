"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, PieChartIcon as PieIcon, Clock } from "lucide-react"
import {
  ResponsiveContainer,
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts"

const revenueData = [
  { month: "Jan", revenue: 4500, expenses: 1800 },
  { month: "Feb", revenue: 5200, expenses: 2300 },
  { month: "Mar", revenue: 6100, expenses: 2100 },
  { month: "Apr", revenue: 5800, expenses: 2400 },
  { month: "May", revenue: 7000, expenses: 2600 },
  { month: "Jun", revenue: 7600, expenses: 2800 },
]

const utilizationData = [
  { week: "W1", billable: 28, nonBillable: 12 },
  { week: "W2", billable: 32, nonBillable: 8 },
  { week: "W3", billable: 30, nonBillable: 10 },
  { week: "W4", billable: 34, nonBillable: 6 },
]

const workMix = [
  { name: "Web Dev", value: 55, color: "#3b82f6" },
  { name: "Design", value: 22, color: "#10b981" },
  { name: "Consulting", value: 15, color: "#f59e0b" },
  { name: "Other", value: 8, color: "#ef4444" },
]

export function AnalyticsPage() {
  return (
    <div className="space-y-8 p-4">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">Key performance indicators and trends.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">$7,600</span>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                <TrendingUp className="mr-1 h-3 w-3" />
                8.3%
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Avg. Billable Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">6.4h</span>
              <Badge variant="secondary">
                <Clock className="mr-1 h-3 w-3" />
                /day
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Projects Active</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">8</span>
              <Badge variant="outline">this month</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Work Mix</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">55%</span>
              <Badge variant="secondary">Web Dev</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Revenue vs Expenses</CardTitle>
            <CardDescription>Monthly performance over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Utilization</CardTitle>
            <CardDescription>Billable vs non-billable hours</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={utilizationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="billable" stackId="a" fill="#10b981" />
                <Bar dataKey="nonBillable" stackId="a" fill="#94a3b8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PieIcon className="h-5 w-5" />
            Work Mix
          </CardTitle>
          <CardDescription>Distribution by work type</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={workMix} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                {workMix.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid gap-3 content-start">
            {workMix.map((item) => (
              <div key={item.name} className="flex items-center gap-3">
                <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm font-medium">{item.name}</span>
                <span className="ml-auto text-sm text-muted-foreground">{item.value}%</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
