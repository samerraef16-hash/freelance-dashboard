"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Plus,
  Search,
  Calendar,
  DollarSign,
  User,
  MoreHorizontal,
  Download,
  Upload,
  Briefcase,
  Grid3X3,
  List,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useApp, useProjects } from "@/contexts/app-context"

interface Project {
  id: number
  name: string
  client: string
  status: "active" | "completed" | "on-hold" | "cancelled"
  deadline: string
  budget: number
  progress: number
  description: string
}

export function ProjectsPage() {
  const { state, actions } = useApp()
  const projects = useProjects()
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [viewMode, setViewMode] = useState<"table" | "cards">("cards")

  useEffect(() => {
    setFilteredProjects(projects)
  }, [projects])

  // Filter projects based on search term and status
  useEffect(() => {
    let filtered = projects

    if (searchTerm) {
      filtered = filtered.filter(
        (project) =>
          project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          project.client.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((project) => project.status === statusFilter)
    }

    setFilteredProjects(filtered)
  }, [projects, searchTerm, statusFilter])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700 border-green-200"
      case "completed":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "on-hold":
        return "bg-orange-100 text-orange-700 border-orange-200"
      case "cancelled":
        return "bg-red-100 text-red-700 border-red-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const exportProjects = () => {
    actions.exportData()
  }

  const importProjects = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target?.result as string)
        actions.importData(importedData)
      } catch (error) {
        console.error("Error importing projects:", error)
        alert("Error importing projects. Please check the file format.")
      }
    }
    reader.readAsText(file)
  }

  const ProjectCard = ({ project }: { project: Project }) => (
    <Card className="glass-card border-white/20 rounded-2xl hover-lift overflow-hidden group">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <CardTitle className="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
              {project.name}
            </CardTitle>
            <CardDescription className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                <User className="h-4 w-4 text-slate-600" />
              </div>
              <span className="font-medium text-slate-700">{project.client}</span>
            </CardDescription>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass-card border-white/20 rounded-xl">
              <DropdownMenuItem className="rounded-lg">Edit Project</DropdownMenuItem>
              <DropdownMenuItem className="rounded-lg">View Details</DropdownMenuItem>
              <DropdownMenuItem className="text-red-600 rounded-lg">Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
          <Badge className={`${getStatusColor(project.status)} rounded-lg font-medium border`}>
            {project.status.replace("-", " ")}
          </Badge>
          <span className="text-sm font-medium text-slate-600">{project.progress}% complete</span>
        </div>

        <div className="space-y-2">
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>

        <div className="flex justify-between items-center pt-2">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Calendar className="h-4 w-4" />
            <span>{new Date(project.deadline).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <DollarSign className="h-4 w-4" />
            <span>${project.budget.toLocaleString()}</span>
          </div>
        </div>

        <p className="text-sm text-slate-600 line-clamp-2 pt-2 border-t border-slate-100">{project.description}</p>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
            Projects
          </h1>
          <p className="text-lg text-slate-600">Manage and track all your freelance projects</p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={exportProjects}
            className="rounded-xl hover-lift glass-card border-white/20 bg-transparent"
          >
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <div className="relative">
            <input
              type="file"
              accept=".json"
              onChange={importProjects}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <Button variant="outline" className="rounded-xl hover-lift glass-card border-white/20 bg-transparent">
              <Upload className="mr-2 h-4 w-4" />
              Import
            </Button>
          </div>
          <Button className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg shadow-blue-500/25">
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="glass-card border-white/20 rounded-2xl">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Search projects or clients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 bg-white/50 border-white/20 rounded-xl h-12 focus:bg-white/80 transition-all duration-200"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full lg:w-48 bg-white/50 border-white/20 rounded-xl h-12">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent className="glass-card border-white/20 rounded-xl">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="on-hold">On Hold</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex gap-2">
              <Button
                variant={viewMode === "cards" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("cards")}
                className="rounded-xl"
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "table" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("table")}
                className="rounded-xl"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Projects Display */}
      {viewMode === "cards" ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <Card className="glass-card border-white/20 rounded-2xl overflow-hidden">
          <CardHeader className="pb-6">
            <CardTitle className="text-xl font-semibold text-slate-900">
              All Projects ({filteredProjects.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-200">
                  <TableHead className="font-semibold text-slate-700">Project Name</TableHead>
                  <TableHead className="font-semibold text-slate-700">Client</TableHead>
                  <TableHead className="font-semibold text-slate-700">Status</TableHead>
                  <TableHead className="font-semibold text-slate-700">Deadline</TableHead>
                  <TableHead className="font-semibold text-slate-700">Budget</TableHead>
                  <TableHead className="font-semibold text-slate-700">Progress</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProjects.map((project) => (
                  <TableRow key={project.id} className="border-slate-100 hover:bg-white/50">
                    <TableCell className="font-semibold text-slate-900">{project.name}</TableCell>
                    <TableCell className="text-slate-700">{project.client}</TableCell>
                    <TableCell>
                      <Badge className={`${getStatusColor(project.status)} rounded-lg font-medium border`}>
                        {project.status.replace("-", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-700">{new Date(project.deadline).toLocaleDateString()}</TableCell>
                    <TableCell className="font-semibold text-slate-900">${project.budget.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-20 bg-slate-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-slate-600 min-w-[3rem]">{project.progress}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-xl">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="glass-card border-white/20 rounded-xl">
                          <DropdownMenuItem className="rounded-lg">Edit Project</DropdownMenuItem>
                          <DropdownMenuItem className="rounded-lg">View Details</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600 rounded-lg">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {filteredProjects.length === 0 && (
        <Card className="glass-card border-white/20 rounded-2xl">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-6">
              <Briefcase className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No projects found</h3>
            <p className="text-slate-600 text-center mb-6 max-w-md">
              {searchTerm || statusFilter !== "all"
                ? "Try adjusting your search or filter criteria to find what you're looking for."
                : "Get started by creating your first project and begin tracking your freelance work."}
            </p>
            <Button className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg shadow-blue-500/25">
              <Plus className="mr-2 h-4 w-4" />
              Create Project
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
