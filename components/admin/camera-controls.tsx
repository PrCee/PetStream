"use client"

import { cn } from "@/lib/utils"

import { useState } from "react"
import { GlassCard } from "@/components/ui/glass-card"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { VideoPlayer } from "./video-player"
import { Video, Play, Square, Settings, Monitor, Wifi, WifiOff, Camera, Users, AlertTriangle } from "lucide-react"

interface CameraStation {
  id: string
  name: string
  location: string
  status: "online" | "offline" | "streaming"
  currentPet?: string
  viewers: number
  quality: "1080p" | "720p" | "480p"
  uptime: string
  lastMaintenance: string
}

const cameraStations: CameraStation[] = [
  {
    id: "1",
    name: "Grooming Station 1",
    location: "Main Floor",
    status: "streaming",
    currentPet: "Bella (Golden Retriever)",
    viewers: 1,
    quality: "1080p",
    uptime: "99.8%",
    lastMaintenance: "2 days ago",
  },
  {
    id: "2",
    name: "Grooming Station 2",
    location: "Main Floor",
    status: "online",
    viewers: 0,
    quality: "1080p",
    uptime: "99.9%",
    lastMaintenance: "1 week ago",
  },
  {
    id: "3",
    name: "Drying Area",
    location: "Back Room",
    status: "online",
    viewers: 0,
    quality: "720p",
    uptime: "98.5%",
    lastMaintenance: "3 days ago",
  },
  {
    id: "4",
    name: "Reception Camera",
    location: "Front Desk",
    status: "offline",
    viewers: 0,
    quality: "480p",
    uptime: "0%",
    lastMaintenance: "1 month ago",
  },
]

const getStatusVariant = (status: CameraStation["status"]) => {
  switch (status) {
    case "streaming":
      return "active"
    case "online":
      return "success"
    case "offline":
      return "default"
  }
}

const getStatusIcon = (status: CameraStation["status"]) => {
  switch (status) {
    case "streaming":
      return Video
    case "online":
      return Wifi
    case "offline":
      return WifiOff
  }
}

const getQualityColor = (quality: string) => {
  switch (quality) {
    case "1080p":
      return "text-green-600"
    case "720p":
      return "text-yellow-600"
    case "480p":
      return "text-orange-600"
    default:
      return "text-gray-600"
  }
}

export function CameraControls() {
  const [selectedCamera, setSelectedCamera] = useState<string | null>("1")
  const [currentTime, setCurrentTime] = useState(0)
  const [duration] = useState(3600) // 1 hour for demo

  const selectedCameraData = cameraStations.find((cam) => cam.id === selectedCamera)

  const handleStartStream = (cameraId: string) => {
    console.log(`[v0] Starting stream for camera ${cameraId}`)
    // Update camera status to streaming
  }

  const handleStopStream = (cameraId: string) => {
    console.log(`[v0] Stopping stream for camera ${cameraId}`)
    // Update camera status to online
  }

  const handlePlay = () => {
    console.log(`[v0] Playing video for camera ${selectedCamera}`)
  }

  const handlePause = () => {
    console.log(`[v0] Pausing video for camera ${selectedCamera}`)
  }

  const handleTimeUpdate = (time: number) => {
    setCurrentTime(time)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Controles de Câmera</h1>
          <p className="text-muted-foreground">Gerenciar transmissões ao vivo e estações de câmera</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Configurações de Câmera
          </Button>
          <Button>
            <Monitor className="w-4 h-4 mr-2" />
            Visualização Múltipla
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <GlassCard className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
              <Video className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Transmissões Ativas</p>
              <p className="text-xl font-bold text-foreground">
                {cameraStations.filter((cam) => cam.status === "streaming").length}
              </p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <Camera className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Câmeras Online</p>
              <p className="text-xl font-bold text-foreground">
                {cameraStations.filter((cam) => cam.status !== "offline").length}
              </p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total de Visualizadores</p>
              <p className="text-xl font-bold text-foreground">
                {cameraStations.reduce((sum, cam) => sum + cam.viewers, 0)}
              </p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Câmeras Offline</p>
              <p className="text-xl font-bold text-foreground">
                {cameraStations.filter((cam) => cam.status === "offline").length}
              </p>
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Camera List */}
        <div className="lg:col-span-1">
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Estações de Câmera</h3>

            <div className="space-y-3">
              {cameraStations.map((camera) => {
                const StatusIcon = getStatusIcon(camera.status)
                const isSelected = selectedCamera === camera.id

                return (
                  <div
                    key={camera.id}
                    className={cn(
                      "p-4 rounded-lg border cursor-pointer transition-all duration-200",
                      isSelected
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border hover:border-primary/50 hover:bg-muted/30",
                    )}
                    onClick={() => setSelectedCamera(camera.id)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <StatusIcon
                          className={cn(
                            "w-4 h-4",
                            camera.status === "streaming"
                              ? "text-green-600"
                              : camera.status === "online"
                                ? "text-blue-600"
                                : "text-gray-400",
                          )}
                        />
                        <span className="font-medium text-sm">{camera.name}</span>
                      </div>
                      <StatusBadge variant={getStatusVariant(camera.status)}>{camera.status}</StatusBadge>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Local:</span>
                        <span className="text-foreground">{camera.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Qualidade:</span>
                        <span className={getQualityColor(camera.quality)}>{camera.quality}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tempo Online:</span>
                        <span className="text-foreground">{camera.uptime}</span>
                      </div>
                    </div>

                    {camera.currentPet && (
                      <div className="mt-2 p-2 bg-primary/10 rounded text-xs">
                        <span className="text-primary font-medium">{camera.currentPet}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Users className="w-3 h-3" />
                        {camera.viewers} visualizador{camera.viewers !== 1 ? "es" : ""}
                      </div>

                      <div className="flex gap-1">
                        {camera.status === "streaming" ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleStopStream(camera.id)
                            }}
                          >
                            <Square className="w-3 h-3" />
                          </Button>
                        ) : camera.status === "online" ? (
                          <Button
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleStartStream(camera.id)
                            }}
                          >
                            <Play className="w-3 h-3" />
                          </Button>
                        ) : null}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </GlassCard>
        </div>

        {/* Video Player */}
        <div className="lg:col-span-2">
          {selectedCameraData ? (
            <div className="space-y-4">
              <VideoPlayer
                title={`${selectedCameraData.name} - ${selectedCameraData.currentPet || "Ready"}`}
                isLive={selectedCameraData.status === "streaming"}
                duration={duration}
                currentTime={currentTime}
                onTimeUpdate={handleTimeUpdate}
                onPlay={handlePlay}
                onPause={handlePause}
              />

              {/* Camera Details */}
              <GlassCard className="p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="font-medium capitalize">{selectedCameraData.status}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Qualidade</p>
                    <p className={cn("font-medium", getQualityColor(selectedCameraData.quality))}>
                      {selectedCameraData.quality}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Tempo Online</p>
                    <p className="font-medium">{selectedCameraData.uptime}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Última Manutenção</p>
                    <p className="font-medium">{selectedCameraData.lastMaintenance}</p>
                  </div>
                </div>
              </GlassCard>
            </div>
          ) : (
            <GlassCard className="p-6">
              <div className="aspect-video bg-muted/30 rounded-lg flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <Monitor className="w-16 h-16 mx-auto mb-4" />
                  <p className="text-lg font-medium">Selecione uma câmera para visualizar</p>
                  <p className="text-sm">Escolha da lista de câmeras à esquerda</p>
                </div>
              </div>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  )
}
