"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Play, Pause, Volume2, VolumeX, Maximize, ArrowLeft } from "lucide-react"

interface VideoPlayerProps {
  petName: string
  isLive?: boolean
  onBack?: () => void
}

export function VideoPlayer({ petName, isLive = true, onBack }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen()
      } else {
        videoRef.current.requestFullscreen()
      }
    }
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/50 to-transparent">
        <div className="px-4 py-4 safe-area-top">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="p-2 text-white hover:bg-white/20" onClick={onBack}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="font-semibold text-white">{petName} - Sessão</h1>
                {isLive && (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-xs text-white/75">AO VIVO</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Video Container */}
      <div
        className="relative w-full h-full flex items-center justify-center"
        onClick={() => setShowControls(!showControls)}
      >
        {/* Placeholder Video */}
        <div className="w-full h-full bg-gray-900 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Play className="w-12 h-12 text-white/75" />
            </div>
            <p className="text-lg font-medium mb-2">Sessão de Banho e Tosa</p>
            <p className="text-sm text-white/75">
              {isLive ? "Transmissão ao vivo do Pet Spa Premium" : "Sessão gravada"}
            </p>
          </div>
        </div>

        {/* Video Controls */}
        {showControls && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 to-transparent">
            <div className="px-4 py-6 safe-area-bottom">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="sm" className="p-2 text-white hover:bg-white/20" onClick={togglePlay}>
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </Button>

                  <Button variant="ghost" size="sm" className="p-2 text-white hover:bg-white/20" onClick={toggleMute}>
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </Button>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  className="p-2 text-white hover:bg-white/20"
                  onClick={toggleFullscreen}
                >
                  <Maximize className="w-5 h-5" />
                </Button>
              </div>

              {!isLive && (
                <div className="mt-4">
                  <div className="w-full bg-white/20 rounded-full h-1">
                    <div className="bg-primary h-1 rounded-full" style={{ width: "35%" }} />
                  </div>
                  <div className="flex justify-between text-xs text-white/75 mt-1">
                    <span>12:34</span>
                    <span>35:42</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
