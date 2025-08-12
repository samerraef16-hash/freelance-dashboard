"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"

// Types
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

interface DashboardData {
  totalProjects: number
  totalEarnings: number
  tasksDue: number
  activeClients: number
}

interface ProfileData {
  personalInfo: {
    firstName: string
    lastName: string
    email: string
    phone: string
    location: string
    website: string
    bio: string
    avatar: string
  }
  professional: {
    title: string
    hourlyRate: number
    skills: string[]
    experience: string
    availability: string
  }
  preferences: {
    emailNotifications: boolean
    projectUpdates: boolean
    marketingEmails: boolean
    darkMode: boolean
  }
  security: {
    currentPassword: string
    newPassword: string
    confirmPassword: string
  }
}

interface AppState {
  projects: Project[]
  dashboardData: DashboardData
  profileData: ProfileData
  loading: boolean
  error: string | null
}

// Action types
type AppAction =
  | { type: "SET_PROJECTS"; payload: Project[] }
  | { type: "ADD_PROJECT"; payload: Project }
  | { type: "UPDATE_PROJECT"; payload: { id: number; updates: Partial<Project> } }
  | { type: "DELETE_PROJECT"; payload: number }
  | { type: "SET_DASHBOARD_DATA"; payload: DashboardData }
  | { type: "SET_PROFILE_DATA"; payload: ProfileData }
  | { type: "UPDATE_PROFILE_SECTION"; payload: { section: keyof ProfileData; data: any } }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "IMPORT_DATA"; payload: Partial<AppState> }

// Initial state
const initialState: AppState = {
  projects: [
    {
      id: 1,
      name: "E-commerce Website",
      client: "TechCorp Inc.",
      status: "active",
      deadline: "2024-02-15",
      budget: 8500,
      progress: 75,
      description: "Complete redesign of the company's e-commerce platform",
    },
    {
      id: 2,
      name: "Mobile App Design",
      client: "StartupXYZ",
      status: "active",
      deadline: "2024-02-28",
      budget: 12000,
      progress: 45,
      description: "UI/UX design for iOS and Android mobile application",
    },
    {
      id: 3,
      name: "Brand Identity",
      client: "InnovateLab",
      status: "completed",
      deadline: "2024-01-20",
      budget: 3500,
      progress: 100,
      description: "Complete brand identity package including logo and guidelines",
    },
    {
      id: 4,
      name: "Website Maintenance",
      client: "LocalBiz",
      status: "active",
      deadline: "2024-03-10",
      budget: 2000,
      progress: 20,
      description: "Monthly website maintenance and updates",
    },
    {
      id: 5,
      name: "Marketing Campaign",
      client: "GrowthCo",
      status: "on-hold",
      deadline: "2024-03-15",
      budget: 5500,
      progress: 30,
      description: "Digital marketing campaign design and implementation",
    },
    {
      id: 6,
      name: "Database Migration",
      client: "DataTech",
      status: "completed",
      deadline: "2024-01-10",
      budget: 7500,
      progress: 100,
      description: "Migration of legacy database to modern cloud infrastructure",
    },
  ],
  dashboardData: {
    totalProjects: 24,
    totalEarnings: 28500,
    tasksDue: 8,
    activeClients: 12,
  },
  profileData: {
    personalInfo: {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA",
      website: "https://johndoe.dev",
      bio: "Experienced full-stack developer with 8+ years in web development.",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    professional: {
      title: "Full Stack Developer",
      hourlyRate: 85,
      skills: ["React", "Node.js", "TypeScript", "Python", "AWS", "MongoDB"],
      experience: "8+ years",
      availability: "Available",
    },
    preferences: {
      emailNotifications: true,
      projectUpdates: true,
      marketingEmails: false,
      darkMode: false,
    },
    security: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  },
  loading: false,
  error: null,
}

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_PROJECTS":
      return { ...state, projects: action.payload }

    case "ADD_PROJECT":
      return {
        ...state,
        projects: [...state.projects, action.payload],
        dashboardData: {
          ...state.dashboardData,
          totalProjects: state.dashboardData.totalProjects + 1,
        },
      }

    case "UPDATE_PROJECT":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.payload.id ? { ...project, ...action.payload.updates } : project,
        ),
      }

    case "DELETE_PROJECT":
      return {
        ...state,
        projects: state.projects.filter((project) => project.id !== action.payload),
        dashboardData: {
          ...state.dashboardData,
          totalProjects: state.dashboardData.totalProjects - 1,
        },
      }

    case "SET_DASHBOARD_DATA":
      return { ...state, dashboardData: action.payload }

    case "SET_PROFILE_DATA":
      return { ...state, profileData: action.payload }

    case "UPDATE_PROFILE_SECTION":
      return {
        ...state,
        profileData: {
          ...state.profileData,
          [action.payload.section]: {
            ...state.profileData[action.payload.section],
            ...action.payload.data,
          },
        },
      }

    case "SET_LOADING":
      return { ...state, loading: action.payload }

    case "SET_ERROR":
      return { ...state, error: action.payload }

    case "IMPORT_DATA":
      return { ...state, ...action.payload }

    default:
      return state
  }
}

// Context
const AppContext = createContext<{
  state: AppState
  dispatch: React.Dispatch<AppAction>
  actions: {
    addProject: (project: Omit<Project, "id">) => void
    updateProject: (id: number, updates: Partial<Project>) => void
    deleteProject: (id: number) => void
    updateDashboardData: (data: Partial<DashboardData>) => void
    updateProfileSection: (section: keyof ProfileData, data: any) => void
    exportData: () => void
    importData: (data: any) => void
    saveToLocalStorage: () => void
    loadFromLocalStorage: () => void
  }
} | null>(null)

// Provider component
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem("freelance-dashboard-state")
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData)
        dispatch({ type: "IMPORT_DATA", payload: parsedData })
      } catch (error) {
        console.error("Error loading data from localStorage:", error)
      }
    }
  }, [])

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("freelance-dashboard-state", JSON.stringify(state))
  }, [state])

  // Action creators
  const actions = {
    addProject: (project: Omit<Project, "id">) => {
      const newProject = {
        ...project,
        id: Math.max(...state.projects.map((p) => p.id), 0) + 1,
      }
      dispatch({ type: "ADD_PROJECT", payload: newProject })
    },

    updateProject: (id: number, updates: Partial<Project>) => {
      dispatch({ type: "UPDATE_PROJECT", payload: { id, updates } })
    },

    deleteProject: (id: number) => {
      dispatch({ type: "DELETE_PROJECT", payload: id })
    },

    updateDashboardData: (data: Partial<DashboardData>) => {
      dispatch({
        type: "SET_DASHBOARD_DATA",
        payload: { ...state.dashboardData, ...data },
      })
    },

    updateProfileSection: (section: keyof ProfileData, data: any) => {
      dispatch({ type: "UPDATE_PROFILE_SECTION", payload: { section, data } })
    },

    exportData: () => {
      const exportData = {
        ...state,
        exportDate: new Date().toISOString(),
      }
      const dataStr = JSON.stringify(exportData, null, 2)
      const dataBlob = new Blob([dataStr], { type: "application/json" })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement("a")
      link.href = url
      link.download = `freelance-dashboard-${new Date().toISOString().split("T")[0]}.json`
      link.click()
      URL.revokeObjectURL(url)
    },

    importData: (data: any) => {
      try {
        // Validate and sanitize imported data
        const validatedData: Partial<AppState> = {}

        if (data.projects && Array.isArray(data.projects)) {
          validatedData.projects = data.projects
        }

        if (data.dashboardData) {
          validatedData.dashboardData = data.dashboardData
        }

        if (data.profileData) {
          validatedData.profileData = data.profileData
        }

        dispatch({ type: "IMPORT_DATA", payload: validatedData })
      } catch (error) {
        dispatch({ type: "SET_ERROR", payload: "Failed to import data" })
      }
    },

    saveToLocalStorage: () => {
      localStorage.setItem("freelance-dashboard-state", JSON.stringify(state))
    },

    loadFromLocalStorage: () => {
      const savedData = localStorage.getItem("freelance-dashboard-state")
      if (savedData) {
        const parsedData = JSON.parse(savedData)
        dispatch({ type: "IMPORT_DATA", payload: parsedData })
      }
    },
  }

  return <AppContext.Provider value={{ state, dispatch, actions }}>{children}</AppContext.Provider>
}

// Custom hook to use the context
export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}

// Selector hooks for specific data
export function useProjects() {
  const { state } = useApp()
  return state.projects
}

export function useDashboardData() {
  const { state } = useApp()
  return state.dashboardData
}

export function useProfileData() {
  const { state } = useApp()
  return state.profileData
}
