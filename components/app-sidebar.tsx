"use client"

import { useEffect, useState } from "react"
import { BarChart3, History, LayoutDashboard, Eye, EyeOff } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { PiggyBankIcon } from "@/components/piggy-bank-icon"
import { DepositModal } from "@/components/deposit-modal"
import { useUser } from "@/context/UserContext"
const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Projects", href: "/projects", icon: BarChart3 },
  { name: "Transaction History", href: "/transactions", icon: History },
]



export function AppSidebar() {
  const pathname = usePathname()
  const [showBalance, setShowBalance] = useState(false)
  const [depositOpen, setDepositOpen] = useState(false)
  const { user, loading, refetchUser, setLoading } = useUser();

  useEffect(() => {
    if (!user) {
      refetchUser();
    }
  }, [user]);



  return (
      <>
      <div className="flex h-screen w-72 flex-col border-r bg-card">
        <div className="flex h-16 items-center gap-2 border-b px-6">
          <PiggyBankIcon className="w-10 h-10" />
          <div>
            <h1 className="text-xl font-bold">PiggyVest</h1>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t">
          <div className="bg-gradient-to-br from-primary via-primary/80 to-primary/60 rounded-xl p-4 text-white shadow-lg flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1">
                <p className="text-xs opacity-75 mb-1">Account Holder</p>
                <p className="font-semibold text-sm">{user?.first_name} {user?.last_name}</p>
                <p className="font-mono text-xs tracking-widest opacity-80 mt-2">{user?.account_id}</p>
              </div>
              <PiggyBankIcon className="w-8 h-8 opacity-80 flex-shrink-0" />
            </div>

            <div className="flex items-center justify-between gap-4 pt-2 border-t border-white/20">
              <div className="flex-1 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs opacity-75">Wallet</span>
                  <button
                    onClick={() => setShowBalance(!showBalance)}
                    className="hover:opacity-75 transition-opacity"
                    aria-label="Toggle balance visibility"
                    >
                    {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4"/>}
                  </button>
                </div>
                <p 
                  className="text-lg font-bold tracking-wider">
                  {showBalance ? `${user?.balance.toLocaleString('en-US', { style: 'currency', currency: 'GHS' })}` : "●●●●●●●●●●"}
                </p>
              </div>
            </div>
                   <div className="flex items-center justify-between gap-4 pt-2 border-t border-white/20">
              <div className="flex-1 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs opacity-75">Total Invested</span>
                  <button
                    onClick={() => setShowBalance(!showBalance)}
                    className="hover:opacity-75 transition-opacity"
                    aria-label="Toggle balance visibility"
                    >
                    {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4"/>}
                  </button>
                </div>
                <p 
                  className="text-lg font-bold tracking-wider">
                  {showBalance ? `${user?.balance.toLocaleString('en-US', { style: 'currency', currency: 'GHS' })}` : "●●●●●●●●●●"}
                </p>
              </div>
            </div>
            <div>
              <p className="text-xs opacity-75 mb-1">Gains</p>
              <p className="font-semibold text-base">{user?.interest_gained.toLocaleString('en-US', { style: 'currency', currency: 'GHS' })}</p>
            </div>
            <Button
              onClick={() => setDepositOpen(true)}
              className="w-full bg-white text-primary hover:bg-white/90 font-semibold text-sm py-2"
                  >
              Add Funds
            </Button>
          </div>
        </div>
      </div>

      <DepositModal open={depositOpen} onOpenChange={setDepositOpen} balance={user?.balance || 0} />
    </>
  )
}
