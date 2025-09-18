"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  MapPin,
  Video,
  Settings,
  Users,
  Calendar,
  Heart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const navigation = [
  { id: "dashboard", label: "Painel", icon: LayoutDashboard },
  { id: "trips", label: "Gerenciamento de Viagens", icon: MapPin },
  { id: "cameras", label: "Controles de Câmera", icon: Video },
  { id: "schedule", label: "Agenda", icon: Calendar },
  { id: "customers", label: "Clientes", icon: Users },
  { id: "settings", label: "Configurações", icon: Settings },
]

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div
      className={cn(
        "h-screen bg-sidebar/95 backdrop-blur-lg border-r border-sidebar-border/50 transition-all duration-300 shadow-xl",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div className="p-4">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center shadow-lg">
            <Heart className="w-6 h-6 text-white" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-xl font-bold text-sidebar-foreground">PetStream</h1>
              <p className="text-xs text-muted-foreground font-medium">Painel Administrativo</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id

            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3 h-12 text-sm font-medium transition-all duration-200",
                  collapsed && "justify-center px-2",
                  isActive && "premium-gradient text-white shadow-lg hover:shadow-xl",
                  !isActive && "hover:bg-muted/30 text-sidebar-foreground hover:text-foreground",
                )}
                onClick={() => onTabChange(item.id)}
              >
                <Icon className="w-5 h-5" />
                {!collapsed && <span>{item.label}</span>}
              </Button>
            )
          })}
        </nav>
      </div>

      {/* Collapse Toggle */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute -right-3 top-20 w-7 h-7 rounded-full bg-card border border-border shadow-lg hover:shadow-xl hover:bg-primary/5 transition-all"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4 text-primary" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-primary" />
        )}
      </Button>
    </div>
  )
}
