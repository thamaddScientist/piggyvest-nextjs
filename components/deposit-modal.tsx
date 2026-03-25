"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Smartphone, Landmark, CreditCard, ChevronLeft } from "lucide-react"

interface DepositModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  balance: string | number
}

type PaymentMethod = "mobile-money" | "direct-deposit" | "paystack"
type Step = "method" | "mobile-money" | "direct-deposit" | "paystack"

const banks = ["Stanbic Bank", "Cal Bank", "Ecobank", "Access Bank"]

export function DepositModal({ open, onOpenChange, balance }: DepositModalProps) {
  const [step, setStep] = useState<Step>("method")
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null)

  // Mobile Money form state
  const [mobileNumber, setMobileNumber] = useState("")
  const [mobileAccount, setMobileAccount] = useState("")

  // Direct Deposit form state
  const [accountNumber, setAccountNumber] = useState("")
  const [depositAmount, setDepositAmount] = useState("")
  const [selectedBank, setSelectedBank] = useState("")

  const handleMethodSelect = (method: PaymentMethod) => {
    setSelectedMethod(method)
    if (method === "mobile-money") setStep("mobile-money")
    if (method === "direct-deposit") setStep("direct-deposit")
    if (method === "paystack") setStep("paystack")
  }

  const handleMobileMoneySubmit = () => {
    if (mobileNumber && mobileAccount) {
      console.log("Mobile Money deposit:", { mobileNumber, mobileAccount })
      onOpenChange(false)
      resetForm()
    }
  }

  const handleDirectDepositSubmit = () => {
    if (accountNumber && depositAmount && selectedBank) {
      console.log("Direct deposit:", { accountNumber, depositAmount, selectedBank })
      onOpenChange(false)
      resetForm()
    }
  }

  const handlePaystackSubmit = () => {
    // Redirect to Paystack flow
    console.log("Redirecting to Paystack...")
    onOpenChange(false)
    resetForm()
  }

  const resetForm = () => {
    setStep("method")
    setSelectedMethod(null)
    setMobileNumber("")
    setMobileAccount("")
    setAccountNumber("")
    setDepositAmount("")
    setSelectedBank("")
  }

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      resetForm()
    }
    onOpenChange(newOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Funds to Your Account</DialogTitle>
          <DialogDescription>Choose your preferred payment method to deposit funds</DialogDescription>
        </DialogHeader>

        {step === "method" && (
          <div className="space-y-3">
            <button
              onClick={() => handleMethodSelect("mobile-money")}
              className="w-full flex items-center gap-4 p-4 border rounded-lg hover:bg-accent transition-colors text-left"
            >
              <Smartphone className="w-6 h-6 text-primary flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm">Mobile Money</p>
                <p className="text-xs text-muted-foreground">MTN, Vodafone, Airtel</p>
              </div>
            </button>

            <button
              onClick={() => handleMethodSelect("direct-deposit")}
              className="w-full flex items-center gap-4 p-4 border rounded-lg hover:bg-accent transition-colors text-left"
            >
              <Landmark className="w-6 h-6 text-primary flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm">Direct Bank Deposit</p>
                <p className="text-xs text-muted-foreground">Transfer from your bank account</p>
              </div>
            </button>

            <button
              onClick={() => handleMethodSelect("paystack")}
              className="w-full flex items-center gap-4 p-4 border rounded-lg hover:bg-accent transition-colors text-left"
            >
              <CreditCard className="w-6 h-6 text-primary flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm">Paystack</p>
                <p className="text-xs text-muted-foreground">Card and other payment methods</p>
              </div>
            </button>
          </div>
        )}

        {step === "mobile-money" && (
          <div className="space-y-4">
            <button
              onClick={() => setStep("method")}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
            <div className="space-y-2">
              <Label htmlFor="mobile">Mobile Number</Label>
              <Input
                id="mobile"
                placeholder="e.g., 0551234567"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="account">Account/Wallet Name</Label>
              <Input
                id="account"
                placeholder="Your account name"
                value={mobileAccount}
                onChange={(e) => setMobileAccount(e.target.value)}
              />
            </div>
            <Button onClick={handleMobileMoneySubmit} className="w-full" disabled={!mobileNumber || !mobileAccount}>
              Proceed
            </Button>
          </div>
        )}

        {step === "direct-deposit" && (
          <div className="space-y-4">
            <button
              onClick={() => setStep("method")}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
            <div className="space-y-2">
              <Label htmlFor="bank">Select Bank</Label>
              <select
                id="bank"
                value={selectedBank}
                onChange={(e) => setSelectedBank(e.target.value)}
                className="w-full px-3 py-2 border rounded-md bg-background"
              >
                <option value="">Choose a bank</option>
                {banks.map((bank) => (
                  <option key={bank} value={bank}>
                    {bank}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="account-number">Account Number</Label>
              <Input
                id="account-number"
                placeholder="Your account number"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (GHS)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
              />
            </div>
            <Button
              onClick={handleDirectDepositSubmit}
              className="w-full"
              disabled={!accountNumber || !depositAmount || !selectedBank}
            >
              Proceed
            </Button>
          </div>
        )}

        {step === "paystack" && (
          <div className="space-y-4">
            <button
              onClick={() => setStep("method")}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
            <p className="text-sm text-muted-foreground">
              You will be redirected to Paystack to complete your payment.
            </p>
            <Button onClick={handlePaystackSubmit} className="w-full">
              Continue to Paystack
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
