"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sprout, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"
import { loginAPI } from "@/services/services"
import { LoginResponse } from "@/lib/models/users"
import { useQuery } from "@tanstack/react-query"
import { setCookieData } from "@/lib/utils"



export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("John Doe")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const axios = require('axios').default

  const handleLogin = async () => {
    setError("")

    try {
      const response: any = await loginAPI(email, password)

      if(!response) {
        throw new Error('Login failed')
      }
      if(response.status === 401) {
        console.log("Wrong credentials")
        setError("Password or email is incorrect. Please try again.")
        return
      }
        const data:LoginResponse = response.data
        console.log(data)
        const token = data.token
        const user_id = data.user_id
        
        console.log(token, user_id)
        console.log("Login successful", token, user_id)
        if (token && user_id) {
          // response.cookies
          setCookieData("access_token", token)
          // setCookieData("user_id", user_id)
          router.push("/dashboard")
          
          localStorage.getItem("lastname");
      }
    } catch (error) {
      console.error(error);
      setError("An error occurred during login. Please try again.")
    }
    
  }


  

  

  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-accent/20 to-background p-4">
      <Card className="w-full max-w-md border-2 shadow-lg">
        <CardHeader className="space-y-3 text-center pb-6">
          <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center">
            <Sprout className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="text-3xl font-bold">PiggyVest</CardTitle>
            <CardDescription className="text-base mt-2">Crowd-farming investment platform</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <div className="space-y-2">
            <Label htmlFor="name">Your Email</Label>
            <Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="accountId">Account ID</Label>
            <Input id="accountId" value="PV-10234" disabled className="bg-muted" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Your Password</Label>
            <Input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" />
          </div>
          <Button className="w-full h-11 text-base font-medium" onClick={handleLogin} size="lg">
            Access Dashboard
          </Button>
          <div className="flex flex-col gap-3">
            <Link href="/auth/signup" className="w-full">
              <Button variant="outline" className="w-full h-11 text-base font-medium bg-transparent" size="lg">
                Create Account
              </Button>
            </Link>
          </div>
          <p className="text-xs text-center text-muted-foreground">This is a demo application using mock data</p>
        </CardContent>
      </Card>
    </div>
  )
}
