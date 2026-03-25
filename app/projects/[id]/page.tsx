"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { mockProjects } from "@/lib/mock-data"
import { useUser } from "@/context/UserContext"
import { ArrowLeft, MapPin, TrendingUp, CheckCircle2, Circle, Clock, AlertCircle, Award } from "lucide-react"
import { JoinProjectModal } from "@/components/join-project-modal"
import { getProjectsDetailsAPI } from "@/services/services"
import { Project } from "@/lib/models/project"

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  // const project = mockProjects.find((p) => p.projectId === params.id)

  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false)
  const [isShareholder, setIsShareholder] = useState(false)
  const [projectsLoading, setProjectsLoading] = useState(false)
  const [project, setProject] = useState<Project | null>(null)
  const { user, loading, refetchUser, setLoading } = useUser();

  useEffect(() => {
    if (!user) {
      refetchUser();
    }
  }, [user]);



   useEffect(() => {
    const fetchProject = async () => {
      try {
        setProjectsLoading(true)
        const data = await getProjectsDetailsAPI(params.id as string)
        setProject(data || null)
      } catch (error) {
        console.error("Failed to fetch projects:", error)
        setProject(null)
      } finally {
        setProjectsLoading(false)
      }
    }

    fetchProject()
  }, [])


  if (!project) {
    return (
      <div className="p-8">
        <p>Project not found</p>
      </div>
    )
  }

  const totalBudget = project.budget.operational + project.budget.capital

  const handleJoinComplete = (amount: number) => {
    console.log("[v0] User invested:", amount)
    setIsShareholder(true)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-4 w-4 text-green-600" />
      case "in-progress":
        return <Clock className="h-4 w-4 text-blue-600" />
      default:
        return <Circle className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return (
          <Badge variant="destructive" className="text-xs">
            High
          </Badge>
        )
      case "medium":
        return (
          <Badge variant="secondary" className="text-xs">
            Medium
          </Badge>
        )
      default:
        return (
          <Badge variant="outline" className="text-xs">
            Low
          </Badge>
        )
    }
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">{project.projectName}</h1>
          <div className="flex items-center gap-2 mt-1.5">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{project.location}</span>
          </div>
        </div>
        <Badge variant={project.progress >= 50 ? "default" : "secondary"} className="text-base px-3 py-1">
          {project.progress}% Complete
        </Badge>
        {!isShareholder ? (
          <Button onClick={() => setIsJoinModalOpen(true)} size="lg" className="ml-2">
            Join Project
          </Button>
        ) : (
          <Badge variant="default" className="text-base px-4 py-2 ml-2 bg-amber-500 hover:bg-amber-600">
            <Award className="h-4 w-4 mr-1.5" />
            Shareholder
          </Badge>
        )}
      </div>

      <JoinProjectModal
        open={isJoinModalOpen}
        onOpenChange={setIsJoinModalOpen}
        projectName={project.projectName}
        description={project.description}
        availableBalance={user?.balance.toLocaleString('en-US', { style: 'currency', currency: 'GHS' }) || 0}
        onJoinComplete={handleJoinComplete}
      />

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Your Investment</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">GHS {project.amountInvested.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Current Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-bold">GHS {project.currentBalance.toLocaleString()}</p>
              {project.currentBalance > project.amountInvested && (
                <span className="text-sm text-primary flex items-center font-semibold">
                  <TrendingUp className="h-4 w-4 mr-1" />+
                  {(((project.currentBalance - project.amountInvested) / project.amountInvested) * 100).toFixed(1)}%
                </span>
              )}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Project Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">GHS {project.balance.toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Project Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">{project.description}</p>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Budget Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Operational Cost</span>
                <span className="font-semibold">GHS {project.budget.operational.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Capital Cost</span>
                <span className="font-semibold">GHS {project.budget.capital.toLocaleString()}</span>
              </div>
              <div className="pt-2 border-t">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total Budget</span>
                  <span className="text-lg font-bold">GHS {totalBudget.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Project Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Completion Status</span>
                <span className="font-semibold">{project.progress}%</span>
              </div>
              <Progress value={project.progress} className="h-3" />
            </div>
            <div className="pt-2">
              <p className="text-xs text-muted-foreground mb-1">
                {project.progress >= 75
                  ? "Nearly complete"
                  : project.progress >= 50
                    ? "Progressing well"
                    : "Early stages"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Project Updates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {project.updates.map((update, index) => (
              <div key={index} className="flex items-start gap-3 pb-3 last:pb-0 border-b last:border-0">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-sm leading-relaxed">{update}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Project Backlog</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {project.backlog.map((task) => (
              <div
                key={task.id}
                className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="mt-0.5">{getStatusIcon(task.status)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p
                      className={`text-sm font-medium leading-relaxed ${task.status === "completed" ? "line-through text-muted-foreground" : ""}`}
                    >
                      {task.title}
                    </p>
                    {getPriorityBadge(task.priority)}
                  </div>
                  {task.dueDate && (
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
