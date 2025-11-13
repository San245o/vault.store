"use client"

import { useState } from "react"
import { Navbar09 } from "@/components/ui/navbar-09"
import { LeftSidebar } from "@/components/ui/left-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { useRouter } from "next/navigation"
import { Share2, CheckCircle2, AlertCircle, Mail, User, ShieldCheck } from "lucide-react"

export default function ShareProof() {
  const router = useRouter()
  const [selectedCredentials, setSelectedCredentials] = useState<string[]>([])
  const [recipientEmail, setRecipientEmail] = useState("")
  const [recipientName, setRecipientName] = useState("")
  const [isSharing, setIsSharing] = useState(false)
  const [shareStatus, setShareStatus] = useState<"idle" | "success" | "error">("idle")

  const handleNavItemClick = (href: string) => {
    router.push(href)
  }

  const handleUserItemClick = (item: string) => {
    if (item === 'logout') {
      router.push('/')
    }
  }

  const credentials = [
    { 
      id: "aadhaar", 
      name: "Aadhaar Card", 
      issuer: "UIDAI", 
      status: "verified",
      documentId: "AADH-2024-4839201",
      issuedDate: "Jan 15, 2024"
    },
    { 
      id: "pan", 
      name: "PAN Card", 
      issuer: "Income Tax Dept", 
      status: "verified",
      documentId: "PANC-2024-7362819",
      issuedDate: "Feb 20, 2024"
    },
    { 
      id: "dl", 
      name: "Driving License", 
      issuer: "RTO", 
      status: "verified",
      documentId: "DL-2024-5928374",
      issuedDate: "Mar 10, 2024"
    },
    { 
      id: "10th", 
      name: "10th Marksheet", 
      issuer: "CBSE", 
      status: "verified",
      documentId: "EDU-2024-1847392",
      issuedDate: "Apr 5, 2024"
    },
    { 
      id: "12th", 
      name: "12th Marksheet", 
      issuer: "CBSE", 
      status: "pending",
      documentId: "EDU-2024-8362947",
      issuedDate: "Apr 5, 2024"
    },
    { 
      id: "voter", 
      name: "Voter ID", 
      issuer: "Election Commission", 
      status: "verified",
      documentId: "VOTE-2024-9283746",
      issuedDate: "May 12, 2024"
    },
  ]

  const handleCredentialToggle = (credentialId: string) => {
    setSelectedCredentials(prev => 
      prev.includes(credentialId) 
        ? prev.filter(id => id !== credentialId)
        : [...prev, credentialId]
    )
    setShareStatus("idle")
  }

  const handleShare = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (selectedCredentials.length === 0 || !recipientEmail || !recipientName) {
      setShareStatus("error")
      return
    }

    setIsSharing(true)
    
    // Simulate sharing process
    setTimeout(() => {
      setIsSharing(false)
      setShareStatus("success")
      
      // Reset form after 2 seconds
      setTimeout(() => {
        setSelectedCredentials([])
        setRecipientEmail("")
        setRecipientName("")
        setShareStatus("idle")
      }, 2000)
    }, 1500)
  }

  return (
    <div className="min-h-screen w-full bg-[#020617] relative">
      {/* Dark Sphere Grid Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "#020617",
          backgroundImage: `
            linear-gradient(to right, rgba(71,85,105,0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(71,85,105,0.3) 1px, transparent 1px),
            radial-gradient(circle at 50% 50%, rgba(139,92,246,0.15) 0%, transparent 70%)
          `,
          backgroundSize: "32px 32px, 32px 32px, 100% 100%",
        }}
      />
      
      <LeftSidebar />
      
      <div className="ml-64 transition-all duration-300 relative z-10">
        <Navbar09 
          onNavItemClick={handleNavItemClick}
          onUserItemClick={handleUserItemClick}
        />
        
        <main className="container mx-auto px-6 py-8 max-w-6xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 text-foreground">
              Share Credentials
            </h1>
            <p className="text-muted-foreground text-lg">
              Select the credentials you consent to share and specify the recipient
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Credentials Selection */}
            <div className="lg:col-span-2">
              <Card className="border-cyan-400/30 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <ShieldCheck className="h-6 w-6 text-cyan-400" />
                    Select Credentials to Share
                  </CardTitle>
                  <CardDescription>
                    Choose which verified credentials you want to share
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {credentials.map((credential) => (
                      <div
                        key={credential.id}
                        className={`border rounded-lg p-4 transition-all ${
                          selectedCredentials.includes(credential.id)
                            ? 'border-cyan-400 bg-cyan-400/10'
                            : 'border-cyan-400/30 hover:border-cyan-400/50'
                        } ${
                          credential.status === 'pending'
                            ? 'opacity-50 cursor-not-allowed'
                            : 'cursor-pointer'
                        }`}
                        onClick={() => credential.status === 'verified' && handleCredentialToggle(credential.id)}
                      >
                        <div className="flex items-start gap-3">
                          <Checkbox
                            id={credential.id}
                            checked={selectedCredentials.includes(credential.id)}
                            onCheckedChange={() => handleCredentialToggle(credential.id)}
                            disabled={credential.status === 'pending'}
                            className="mt-1"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <Label 
                                htmlFor={credential.id} 
                                className="text-base font-semibold cursor-pointer"
                              >
                                {credential.name}
                              </Label>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                credential.status === 'verified'
                                  ? 'bg-green-500/20 text-green-500'
                                  : 'bg-yellow-500/20 text-yellow-500'
                              }`}>
                                {credential.status}
                              </span>
                            </div>
                            <div className="text-sm text-muted-foreground space-y-1">
                              <p>Issued by: {credential.issuer}</p>
                              <p>ID: {credential.documentId}</p>
                              <p>Issued: {credential.issuedDate}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Selected Count */}
                  <div className="mt-6 p-4 bg-purple-500/10 border border-purple-400/30 rounded-lg">
                    <p className="text-sm text-purple-300">
                      <span className="font-semibold">{selectedCredentials.length}</span> credential(s) selected for sharing
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recipient Information */}
            <div className="lg:col-span-1">
              <Card className="border-cyan-400/30 bg-card/50 backdrop-blur-sm sticky top-24">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Share2 className="h-5 w-5 text-cyan-400" />
                    Recipient Details
                  </CardTitle>
                  <CardDescription>
                    Who will receive the proof?
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleShare} className="space-y-4">
                    {/* Recipient Name */}
                    <div className="space-y-2">
                      <Label htmlFor="recipient-name" className="text-sm font-medium flex items-center gap-2">
                        <User className="h-4 w-4 text-cyan-400" />
                        Recipient Name *
                      </Label>
                      <Input
                        id="recipient-name"
                        type="text"
                        placeholder="John Doe"
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        className="border-cyan-400/30 focus:border-cyan-400 bg-background"
                      />
                    </div>

                    {/* Recipient Email */}
                    <div className="space-y-2">
                      <Label htmlFor="recipient-email" className="text-sm font-medium flex items-center gap-2">
                        <Mail className="h-4 w-4 text-cyan-400" />
                        Recipient Email *
                      </Label>
                      <Input
                        id="recipient-email"
                        type="email"
                        placeholder="john@example.com"
                        value={recipientEmail}
                        onChange={(e) => setRecipientEmail(e.target.value)}
                        className="border-cyan-400/30 focus:border-cyan-400 bg-background"
                      />
                    </div>

                    {/* Status Messages */}
                    {shareStatus === "success" && (
                      <div className="flex items-center gap-2 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <p className="text-xs text-green-500 font-medium">
                          Credentials shared successfully!
                        </p>
                      </div>
                    )}

                    {shareStatus === "error" && (
                      <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                        <AlertCircle className="h-4 w-4 text-red-500" />
                        <p className="text-xs text-red-500 font-medium">
                          Please fill all fields and select at least one credential
                        </p>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="space-y-2 pt-2">
                      <Button
                        type="submit"
                        disabled={isSharing || selectedCredentials.length === 0}
                        className="w-full bg-cyan-400 hover:bg-cyan-500 text-black font-semibold"
                      >
                        {isSharing ? (
                          <>
                            <span className="animate-spin mr-2">⏳</span>
                            Sharing...
                          </>
                        ) : (
                          <>
                            <Share2 className="h-4 w-4 mr-2" />
                            Share Proof
                          </>
                        )}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => router.push('/dashboard')}
                        className="w-full border-cyan-400/30 hover:bg-cyan-400/10"
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>

              {/* Privacy Notice */}
              <Card className="mt-4 border-purple-400/30 bg-purple-500/5">
                <CardHeader>
                  <CardTitle className="text-sm">Privacy Notice</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400 mt-0.5">•</span>
                      <span>Only verified credentials can be shared</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400 mt-0.5">•</span>
                      <span>Recipients receive encrypted proofs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400 mt-0.5">•</span>
                      <span>You maintain full control over your data</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400 mt-0.5">•</span>
                      <span>All sharing is logged on blockchain</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
