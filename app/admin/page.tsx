"use client"

import { useState } from "react"
import { Sidebar } from "@/components/admin/sidebar"
import { DashboardOverview } from "@/components/admin/dashboard-overview"
import { CameraControls } from "@/components/admin/camera-controls"
import { TripManagement } from "@/components/admin/trip-management"

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("dashboard")

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview />
      case "cameras":
        return <CameraControls />
      case "trips":
        return <TripManagement />
      default:
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-foreground">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h1>
            <p className="text-muted-foreground">Esta seção está em desenvolvimento.</p>
          </div>
        )
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 p-8">{renderContent()}</main>
    </div>
  )
}
