"use client"

import { useState } from "react"
import { GlassCard } from "@/components/ui/glass-card"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, MapPin, Video, Phone, Navigation, Clock } from "lucide-react"

interface TripData {
  petName: string
  petImage: string
  status: "pickup" | "in-transit" | "arrived" | "grooming" | "ready"
  estimatedTime: string
  currentLocation: string
  progress: number
}

const mockTrip: TripData = {
  petName: "Bella",
  petImage: "/golden-retriever.png",
  status: "grooming",
  estimatedTime: "45 min",
  currentLocation: "Premium Pet Spa",
  progress: 75,
}

const getStatusInfo = (status: TripData["status"]) => {
  switch (status) {
    case "pickup":
      return { text: "Coleta Agendada", variant: "default" as const, color: "bg-blue-500" }
    case "in-transit":
      return { text: "Em Trânsito", variant: "warning" as const, color: "bg-yellow-500" }
    case "arrived":
      return { text: "Chegou", variant: "active" as const, color: "bg-primary" }
    case "grooming":
      return { text: "Banho e Tosa em Andamento", variant: "active" as const, color: "bg-primary" }
    case "ready":
      return { text: "Pronto para Coleta", variant: "success" as const, color: "bg-green-500" }
  }
}

export function TripTrackingScreen() {
  const [showVideo, setShowVideo] = useState(false)
  const statusInfo = getStatusInfo(mockTrip.status)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Header */}
      <header className="glass border-b border-border/50 sticky top-0 z-50">
        <div className="px-4 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="p-2">
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-3">
              <img
                src={mockTrip.petImage || "/placeholder.svg"}
                alt={mockTrip.petName}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div>
                <h1 className="font-semibold text-foreground">{mockTrip.petName}'s Trip</h1>
                <p className="text-xs text-muted-foreground">{mockTrip.currentLocation}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="p-4 space-y-4">
        {/* Status Card */}
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-4">
            <StatusBadge variant={statusInfo.variant}>{statusInfo.text}</StatusBadge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{mockTrip.estimatedTime} restante</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-muted-foreground mb-2">
              <span>Progresso</span>
              <span>{mockTrip.progress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${statusInfo.color}`}
                style={{ width: `${mockTrip.progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{mockTrip.currentLocation}</span>
          </div>
        </GlassCard>

        {/* Map Placeholder */}
        <GlassCard className="p-0 overflow-hidden">
          <div className="aspect-square bg-muted/50 flex items-center justify-center relative">
            <div className="text-center">
              <Navigation className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground text-sm">Rastreamento GPS ao vivo</p>
              <p className="text-xs text-muted-foreground">Integração com mapa em breve</p>
            </div>

            {/* Mock route indicators */}
            <div className="absolute top-4 left-4 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <div className="absolute bottom-4 right-4 w-3 h-3 bg-primary rounded-full" />
          </div>
        </GlassCard>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="glass-card bg-transparent" onClick={() => setShowVideo(!showVideo)}>
            <Video className="w-4 h-4 mr-2" />
            {showVideo ? "Ocultar Transmissão" : "Assistir ao Vivo"}
          </Button>
          <Button variant="outline" className="glass-card bg-transparent">
            <Phone className="w-4 h-4 mr-2" />
            Ligar para a Loja
          </Button>
        </div>

        {/* Video Player */}
        {showVideo && (
          <GlassCard className="p-0 overflow-hidden">
            <div className="aspect-video bg-black flex items-center justify-center">
              <div className="text-center text-white">
                <Video className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm opacity-75">Transmissão ao Vivo</p>
                <p className="text-xs opacity-50">Sessão de banho e tosa em andamento</p>
              </div>
            </div>
            <div className="p-4 bg-black/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-xs text-muted-foreground">LIVE</span>
                </div>
                <Button size="sm" variant="ghost">
                  Tela Cheia
                </Button>
              </div>
            </div>
          </GlassCard>
        )}
      </main>
    </div>
  )
}
