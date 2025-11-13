"use client"

import { Navbar09 } from "@/components/ui/navbar-09"
import { LeftSidebar } from "@/components/ui/left-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ShieldIcon, FileCheckIcon, KeyIcon, UsersRound, CheckCircle2, Clock, CreditCardIcon, CarIcon, VoteIcon, GraduationCapIcon, IdCardIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import DocumentCard from "@/components/ui/document-card"

export default function Dashboard() {
  const router = useRouter()

  const handleNavItemClick = (href: string) => {
    router.push(href)
  }

  const handleUserItemClick = (item: string) => {
    if (item === 'logout') {
      router.push('/')
    }
  }

  const documents = [
    { name: "Aadhaar Card", icon: IdCardIcon, status: "verified", issuer: "UIDAI", color: "bg-blue-500/10 text-blue-500 border-blue-500/30", id: "AADH-2024-4839201", imagePath: "/Aadhar-Color.png" },
    { name: "PAN Card", icon: CreditCardIcon, status: "verified", issuer: "Income Tax Dept", color: "bg-green-500/10 text-green-500 border-green-500/30", id: "PANC-2024-7362819",imagePath: "/Income-Tax-Department-Color.png" },
    { name: "Driving License", icon: CarIcon, status: "verified", issuer: "RTO", color: "bg-yellow-500/10 text-yellow-500 border-yellow-500/30", id: "DL-2024-5928374" ,imagePath: "/NHAI-Color.png"},
    { name: "10th Marksheet", icon: GraduationCapIcon, status: "verified", issuer: "CBSE", color: "bg-purple-500/10 text-purple-500 border-purple-500/30", id: "EDU-2024-1847392", imagePath: "/CBSE-Color.png" },
    { name: "12th Marksheet", icon: GraduationCapIcon, status: "pending", issuer: "CBSE", color: "bg-purple-500/10 text-purple-500 border-purple-500/30", id: "EDU-2024-8362947", imagePath: "/CBSE-Color.png" },
    { name: "Voter ID", icon: VoteIcon, status: "verified", issuer: "Election Commission", color: "bg-pink-500/10 text-pink-500 border-pink-500/30", id: "VOTE-2024-9283746",imagePath: "/NVSP-Color.png" },
    { name: "UAN Card", icon: IdCardIcon, status: "verified", issuer: "EPFO", color: "bg-orange-500/10 text-orange-500 border-orange-500/30", id: "UAN-2024-3847291", imagePath: "/Income-Tax-Department-Color.png" },
    { name: "Vehicle Registration", icon: CarIcon, status: "pending", issuer: "RTO", color: "bg-cyan-500/10 text-cyan-500 border-cyan-500/30", id: "VEH-2024-7293845", imagePath: "/NHAI-Color.png" },
  ]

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
        
        <main className="container mx-auto px-6 py-8 max-w-7xl">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2" style={{ color: '#F5F5DC' }}>
              Welcome to vaultStore
            </h1>
            <p className="text-muted-foreground text-lg">
              Manage your decentralized identity and credentials securely
            </p>
          </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-cyan-400/30 bg-card hover:border-cyan-400/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Credentials
              </CardTitle>
              <FileCheckIcon className="h-4 w-4 text-cyan-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-cyan-400">12</div>
              <p className="text-xs text-muted-foreground mt-1">
                +2 from last month
              </p>
            </CardContent>
          </Card>

          <Card className="border-cyan-400/30 bg-card hover:border-cyan-400/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Verified DIDs
              </CardTitle>
              <ShieldIcon className="h-4 w-4 text-cyan-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-cyan-400">3</div>
              <p className="text-xs text-muted-foreground mt-1">
                All active
              </p>
            </CardContent>
          </Card>

          <Card className="border-cyan-400/30 bg-card hover:border-cyan-400/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Shared Proofs
              </CardTitle>
              <UsersRound className="h-4 w-4 text-cyan-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-cyan-400">28</div>
              <p className="text-xs text-muted-foreground mt-1">
                +5 this week
              </p>
            </CardContent>
          </Card>

          <Card className="border-cyan-400/30 bg-card hover:border-cyan-400/50 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                IPFS Storage
              </CardTitle>
              <KeyIcon className="h-4 w-4 text-cyan-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-cyan-400">2.4 GB</div>
              <p className="text-xs text-muted-foreground mt-1">
                68% of quota used
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Documents Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold" style={{ color: '#F5F5DC' }}>Your Documents</h2>
              <p className="text-muted-foreground">Manage all your verifiable credentials</p>
            </div>
          </div>

          {/* Documents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {documents.map((doc, idx) => (
              <DocumentCard
                key={idx}
                name={doc.name}
                issuer={doc.issuer}
                documentId={doc.id}
                icon={doc.icon}
                imagePath={doc.imagePath}
                status={doc.status}
              />
            ))}
          </div>
        </div>
        
      </main>
      </div>
    </div>
  )
}
