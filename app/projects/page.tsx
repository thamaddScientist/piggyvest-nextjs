"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { mockProjects } from "@/lib/mock-data"
import { MapPin, TrendingUp, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ProjectsPage() {
  const router = useRouter()

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
        <p className="text-muted-foreground mt-1">Explore all available farming projects</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {mockProjects.map((project) => (
          <Card key={project.projectId} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <CardTitle className="text-xl">{project.projectName}</CardTitle>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {project.location}
                  </div>
                </div>
                <Badge variant={project.progress >= 50 ? "default" : "secondary"}>{project.progress}%</Badge>
              </div>
              <CardDescription className="line-clamp-2 mt-2">{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Project Progress</span>
                  <span className="font-medium">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-2.5" />
              </div>

              <div className="grid grid-cols-2 gap-4 py-3 border-y">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Your Investment</p>
                  <p className="text-base font-semibold">GHS {project.amountInvested.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Current Value</p>
                  <div className="flex items-baseline gap-1.5">
                    <p className="text-base font-semibold">GHS {project.currentBalance.toLocaleString()}</p>
                    {project.currentBalance > project.amountInvested && (
                      <span className="text-xs text-primary flex items-center font-medium">
                        <TrendingUp className="h-3 w-3 mr-0.5" />+
                        {(((project.currentBalance - project.amountInvested) / project.amountInvested) * 100).toFixed(
                          1,
                        )}
                        %
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <Button
                className="w-full"
                variant="default"
                onClick={() => router.push(`/projects/${project.projectId}`)}
              >
                View Details
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
