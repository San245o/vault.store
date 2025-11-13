"use client"

import { useState } from "react"
import { Navbar09 } from "@/components/ui/navbar-09"
import { LeftSidebar } from "@/components/ui/left-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { Upload, FileKey, CheckCircle2, AlertCircle } from "lucide-react"

export default function AddCredential() {
  const router = useRouter()
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [documentType, setDocumentType] = useState<string>("")
  const [isUploading, setIsUploading] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<"idle" | "success" | "error">("idle")

  const handleNavItemClick = (href: string) => {
    router.push(href)
  }

  const handleUserItemClick = (item: string) => {
    if (item === 'logout') {
      router.push('/')
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
      setUploadStatus("idle")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedFile || !documentType) {
      setUploadStatus("error")
      return
    }

    setIsUploading(true)
    
    // Simulate upload process
    setTimeout(() => {
      setIsUploading(false)
      setUploadStatus("success")
      
      // Reset form after 2 seconds
      setTimeout(() => {
        setSelectedFile(null)
        setDocumentType("")
        setUploadStatus("idle")
      }, 2000)
    }, 1500)
  }

  const documentTypes = [
    { value: "aadhaar", label: "Aadhaar Card", issuer: "UIDAI" },
    { value: "pan", label: "PAN Card", issuer: "Income Tax Department" },
    { value: "driving-license", label: "Driving License", issuer: "RTO" },
    { value: "voter-id", label: "Voter ID", issuer: "Election Commission" },
    { value: "10th-marksheet", label: "10th Marksheet", issuer: "CBSE" },
    { value: "12th-marksheet", label: "12th Marksheet", issuer: "CBSE" },
    { value: "uan", label: "UAN Card", issuer: "EPFO" },
    { value: "vehicle-registration", label: "Vehicle Registration", issuer: "RTO" },
    { value: "passport", label: "Passport", issuer: "MEA" },
    { value: "degree", label: "Degree Certificate", issuer: "University" },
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
        
        <main className="container mx-auto px-6 py-8 max-w-4xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 text-foreground">
              Add New Credential
            </h1>
            <p className="text-muted-foreground text-lg">
              Upload your private key and select the document type to add a new credential
            </p>
          </div>

          {/* Main Form Card */}
          <Card className="border-cyan-400/30 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <FileKey className="h-6 w-6 text-cyan-400" />
                Credential Information
              </CardTitle>
              <CardDescription>
                Select the type of document and upload your private key file
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Document Type Selection */}
                <div className="space-y-2">
                  <Label htmlFor="document-type" className="text-sm font-medium">
                    Document Type *
                  </Label>
                  <Select value={documentType} onValueChange={setDocumentType}>
                    <SelectTrigger 
                      id="document-type"
                      className="w-full border-cyan-400/30 focus:border-cyan-400 bg-background"
                    >
                      <SelectValue placeholder="Select document type" />
                    </SelectTrigger>
                    <SelectContent>
                      {documentTypes.map((doc) => (
                        <SelectItem key={doc.value} value={doc.value}>
                          <div className="flex flex-col">
                            <span className="font-medium">{doc.label}</span>
                            <span className="text-xs text-muted-foreground">Issued by {doc.issuer}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* File Upload */}
                <div className="space-y-2">
                  <Label htmlFor="private-key" className="text-sm font-medium">
                    Private Key File *
                  </Label>
                  <div className="relative">
                    <Input
                      id="private-key"
                      type="file"
                      accept=".key,.pem,.json"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <div
                      onClick={() => document.getElementById('private-key')?.click()}
                      className="border-2 border-dashed border-cyan-400/30 rounded-lg p-8 text-center cursor-pointer hover:border-cyan-400/50 transition-all hover:bg-cyan-400/5"
                    >
                      <Upload className="h-12 w-12 mx-auto mb-4 text-cyan-400" />
                      {selectedFile ? (
                        <div>
                          <p className="text-sm font-medium text-foreground mb-1">
                            {selectedFile.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {(selectedFile.size / 1024).toFixed(2)} KB
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-sm font-medium text-foreground mb-1">
                            Click to upload or drag and drop
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Supported formats: .key, .pem, .json
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Status Messages */}
                {uploadStatus === "success" && (
                  <div className="flex items-center gap-2 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <p className="text-sm text-green-500 font-medium">
                      Credential added successfully!
                    </p>
                  </div>
                )}

                {uploadStatus === "error" && (
                  <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                    <AlertCircle className="h-5 w-5 text-red-500" />
                    <p className="text-sm text-red-500 font-medium">
                      Please select both document type and upload a file
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <Button
                    type="submit"
                    disabled={isUploading}
                    className="flex-1 bg-cyan-400 hover:bg-cyan-500 text-black font-semibold"
                  >
                    {isUploading ? (
                      <>
                        <span className="animate-spin mr-2">⏳</span>
                        Processing...
                      </>
                    ) : (
                      "Add Credential"
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.push('/dashboard')}
                    className="border-cyan-400/30 hover:bg-cyan-400/10"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card className="mt-6 border-purple-400/30 bg-purple-500/5">
            <CardHeader>
              <CardTitle className="text-lg">Security Information</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Your private key is encrypted and stored securely on IPFS</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Only you have access to decrypt and manage your credentials</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>All credential verifications are done through blockchain</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
