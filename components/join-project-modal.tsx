"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle2 } from "lucide-react"

interface JoinProjectModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  projectName: string
  description: string
  availableBalance: string | number
  onJoinComplete: (amount: number) => void
}

export function JoinProjectModal({
  open,
  onOpenChange,
  projectName,
  description,
  availableBalance,
  onJoinComplete,
}: JoinProjectModalProps) {
  const [step, setStep] = useState<1 | 2>(1)
  const [amount, setAmount] = useState("")
  const [error, setError] = useState("")

  const handleProceedToAmount = () => {
    setStep(2)
    setError("")
  }

  const handleAmountSubmit = () => {
    const numAmount = Number.parseFloat(amount)

    if (!amount || isNaN(numAmount) || numAmount <= 0) {
      setError("Please enter a valid amount")
      return
    }

    if (numAmount > +availableBalance) {
      setError("Insufficient funds in your account")
      return
    }

    // Complete the join process
    onJoinComplete(numAmount)
    onOpenChange(false)

    // Reset state for next time
    setTimeout(() => {
      setStep(1)
      setAmount("")
      setError("")
    }, 300)
  }

  const handleClose = () => {
    onOpenChange(false)
    // Reset state when closing
    setTimeout(() => {
      setStep(1)
      setAmount("")
      setError("")
    }, 300)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        {step === 1 ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">Join {projectName}</DialogTitle>
              <DialogDescription className="text-base pt-2">
                Review the project details before proceeding
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-muted-foreground">Project Description</h4>
                <p className="text-sm leading-relaxed">{description}</p>
              </div>
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-semibold">Become a shareholder</span>
                </div>
                <p className="text-sm text-muted-foreground pl-7">
                  By joining this project, you'll become a shareholder and earn returns based on your investment.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button onClick={handleProceedToAmount}>Proceed</Button>
            </div>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">Enter Investment Amount</DialogTitle>
              <DialogDescription className="text-base pt-2">
                Choose how much you'd like to invest in this project
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Available Balance</p>
                <p className="text-2xl font-bold text-primary">GHS {availableBalance.toLocaleString()}</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount" className="text-base">
                  Investment Amount (GHS)
                </Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value)
                    setError("")
                  }}
                  className="text-lg h-12"
                  min="0"
                  step="100"
                />
                {error && <p className="text-sm text-destructive">{error}</p>}
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button onClick={handleAmountSubmit}>Complete Investment</Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
