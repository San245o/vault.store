"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronLeft, ChevronRight, FileCheckIcon, ShieldIcon, UsersRound, KeyIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface LeftSidebarProps {
  className?: string
}

export function LeftSidebar({ className }: LeftSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const router = useRouter()

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen bg-card border-r border-border transition-all duration-300 z-50 flex flex-col",
        isCollapsed ? "w-20" : "w-64",
        className,
      )}
    >
      {/* Toggle Button */}
      <div className="flex justify-end p-4">
        <Button variant="ghost" size="icon" onClick={() => setIsCollapsed(!isCollapsed)} className="hover:bg-muted">
          {isCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </Button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 space-y-2">
        <Button
          variant="ghost"
          onClick={() => router.push('/add')}
          className={cn("w-full justify-start hover:bg-muted", isCollapsed && "justify-center px-2")}
        >
          <FileCheckIcon className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
          {!isCollapsed && <span>Add Credential</span>}
        </Button>

        <Button
          variant="ghost"
          className={cn("w-full justify-start hover:bg-muted", isCollapsed && "justify-center px-2")}
        >
          <ShieldIcon className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
          {!isCollapsed && <span>Create DID</span>}
        </Button>

        <Button
          variant="ghost"
          onClick={() => router.push('/share')}
          className={cn("w-full justify-start hover:bg-muted", isCollapsed && "justify-center px-2")}
        >
          <UsersRound className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
          {!isCollapsed && <span>Share Proof</span>}
        </Button>

        <Button
          variant="ghost"
          className={cn("w-full justify-start hover:bg-muted", isCollapsed && "justify-center px-2")}
        >
          <KeyIcon className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
          {!isCollapsed && <span>Manage Keys</span>}
        </Button>
      </nav>

      {/* Recent Activity Timeline - Minimalist */}
      <div className="px-3 py-4 flex-1 overflow-y-auto">
        {!isCollapsed && (
          <h3 className="text-xs font-semibold mb-4 text-muted-foreground uppercase tracking-wider">Recent Activity</h3>
        )}
        <div className="relative">
          {!isCollapsed && <div className="absolute left-[7px] top-0 bottom-0 w-px bg-border" />}

          <div className="space-y-4">
            {[
              { action: "Credential verified", time: "2h ago", type: "success", detail: "Aadhaar Card" },
              { action: "New DID created", time: "1d ago", type: "info", detail: "did:ethr:0x1234..." },
              { action: "Proof shared", time: "3d ago", type: "info", detail: "With Employer" },
              { action: "Verification pending", time: "5d ago", type: "warning", detail: "PAN Card" },
            ].map((activity, idx) => (
              <div key={idx} className="relative flex items-start gap-3">
                <div className="relative z-10 shrink-0 mt-1">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      activity.type === "success"
                        ? "bg-emerald-600"
                        : activity.type === "warning"
                          ? "bg-amber-600"
                          : "bg-slate-400"
                    }`}
                  />
                </div>

                {!isCollapsed ? (
                  <div className="flex-1 pb-2">
                    <div className="bg-transparent p-0 border-0">
                      <p className="text-sm font-medium text-foreground">{activity.action}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.detail}</p>
                      <p className="text-xs text-muted-foreground mt-2">{activity.time}</p>
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="p-4 border-t border-border space-y-4">
        {/* Profile Section */}
        <div
          className={cn(
            "flex items-center gap-3 p-3 rounded-lg bg-muted border border-border",
            isCollapsed && "flex-col gap-2 p-2",
          )}
        >
          <Avatar className={cn("border border-border", isCollapsed && "h-10 w-10")}>
            <AvatarImage src="/placeholder-avatar.jpg" alt="User" />
            <AvatarFallback className="bg-muted text-foreground">SK</AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">sankeerth</p>
              <p className="text-xs text-muted-foreground truncate">sankeerth@example.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
