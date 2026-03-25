"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { mockProjects } from "@/lib/mock-data"
import { MapPin, TrendingUp } from "lucide-react"
import { useUser } from "@/context/UserContext"
import { getUserProjectsAPI } from "@/services/services"
import { Project } from "@/lib/models/project"

export default function DashboardPage() {
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const { user, loading, refetchUser, setLoading } = useUser();
  const [projects, setProjects] = useState<Project[]>([])
  const [projectsLoading, setProjectsLoading] = useState(false)


   useEffect(() => {
    const fetchProjects = async () => {
      try {
        setProjectsLoading(true)
        const data = await getUserProjectsAPI()
        setProjects(data || [])
      } catch (error) {
        console.error("Failed to fetch projects:", error)
        setProjects([])
      } finally {
        setProjectsLoading(false)
      }
    }

    fetchProjects()
  }, [])

  useEffect(() => {
    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement
      setScrolled(target.scrollTop > 100)
    }

    const mainContent = document.getElementById("dashboard-main-content")
    if (mainContent) {
      mainContent.addEventListener("scroll", handleScroll)
      return () => mainContent.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <div id="dashboard-main-content" className="h-full overflow-y-auto">
      <div
        className="relative bg-gradient-to-b from-sky-400 to-sky-300 transition-all duration-500"
        style={{
          height: scrolled ? "0px" : "200px",
          opacity: scrolled ? 0 : 1,
        }}
      >
        {/* Clouds */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Cloud 1 */}
          <div className="absolute top-8 left-[10%] animate-float-slow">
            <div className="relative">
              <div className="absolute w-20 h-8 bg-white rounded-full"></div>
              <div className="absolute w-16 h-8 bg-white rounded-full top-0 left-4"></div>
              <div className="absolute w-12 h-6 bg-white rounded-full top-2 left-8"></div>
            </div>
          </div>

          {/* Cloud 2 */}
          <div className="absolute top-16 right-[15%] animate-float">
            <div className="relative">
              <div className="absolute w-24 h-10 bg-white rounded-full opacity-90"></div>
              <div className="absolute w-20 h-10 bg-white rounded-full top-0 left-5 opacity-90"></div>
              <div className="absolute w-14 h-7 bg-white rounded-full top-3 left-10 opacity-90"></div>
            </div>
          </div>

          {/* Cloud 3 */}
          <div className="absolute top-24 left-[30%] animate-float-slow">
            <div className="relative">
              <div className="absolute w-16 h-7 bg-white rounded-full opacity-80"></div>
              <div className="absolute w-14 h-7 bg-white rounded-full top-0 left-3 opacity-80"></div>
              <div className="absolute w-10 h-5 bg-white rounded-full top-2 left-7 opacity-80"></div>
            </div>
          </div>

          {/* Cloud 4 */}
          <div className="absolute top-12 right-[35%] animate-float">
            <div className="relative">
              <div className="absolute w-18 h-8 bg-white rounded-full opacity-85"></div>
              <div className="absolute w-15 h-8 bg-white rounded-full top-0 left-4 opacity-85"></div>
              <div className="absolute w-11 h-6 bg-white rounded-full top-2 left-8 opacity-85"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 space-y-6">
        <div className={`transition-all duration-500 ${scrolled ? "fixed top-4 right-8 z-10" : "relative"}`}>
          <h1 className={`font-bold tracking-tight transition-all duration-500 ${scrolled ? "text-2xl" : "text-3xl"}`}>
            Dashboard
          </h1>
          {!scrolled && <p className="text-muted-foreground mt-1">Overview of your investment portfolio</p>}
        </div>

        <div>
          <h2 className="text-xl font-semibold">Your Projects</h2>
          <div className="grid gap-4">
            {projects.map((project) => (
              <Card
                key={project.projectId}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => router.push(`/projects/${project.projectId}`)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1 flex-1">
                      <CardTitle className="text-lg">{project.projectName}</CardTitle>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" />
                        {project.location}
                      </div>
                    </div>
                    <Badge variant={project.progress >= 50 ? "default" : "secondary"} className="ml-2">
                      {project.progress}% Complete
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Amount Invested</p>
                      <p className="text-lg font-semibold">GHS {project.amountInvested.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Current Balance</p>
                      <div className="flex items-baseline gap-1.5">
                        <p className="text-lg font-semibold">GHS {project.currentBalance.toLocaleString()}</p>
                        {project.currentBalance > project.amountInvested && (
                          <span className="text-xs text-primary flex items-center">
                            <TrendingUp className="h-3 w-3 mr-0.5" />+
                            {(
                              ((project.currentBalance - project.amountInvested) / project.amountInvested) *
                              100
                            ).toFixed(1)}
                            %
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
