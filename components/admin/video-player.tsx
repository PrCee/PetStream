"use client"

import { useState, useRef, useEffect } from "react"
import { GlassCard } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Settings,
  Download,
  Share2,
  SkipBack,
  SkipForward,
  Camera,
  CreditCard as Record,
  Square,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface VideoPlayerProps {
  src?: string
  title?: string
  isLive?: boolean
  duration?: number
  currentTime?: number
  onTimeUpdate?: (time: number) => void
  onPlay?: () => void
  onPause?: () => void
}

export function VideoPlayer({
  src,
  title = "Transmissão de Banho e Tosa",
  isLive = false,
  duration = 0,
  currentTime = 0,
  onTimeUpdate,
  onPlay,
  onPause,
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState([75])
  const [isMuted, setIsMuted] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const [isRecording, setIsRecording] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
    if (isPlaying) {
      onPause?.()
    } else {
      onPlay?.()
    }
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
  }

  const skipTime = (seconds: number) => {
    const newTime = Math.max(0, Math.min(duration, currentTime + seconds))
    onTimeUpdate?.(newTime)
  }

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange)
  }, [])

  return (
    <GlassCard className="overflow-hidden">
      <div
        ref={containerRef}
        className="relative bg-black group"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        {/* Video Container */}
        <div className="aspect-video relative">
          {src ? (
            <video ref={videoRef} className="w-full h-full object-cover" poster="/pet-grooming-studio.jpg">
              <source src={src} type="video/mp4" />
            </video>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
              <div className="text-center text-white">
                <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-10 h-10" />
                </div>
                <p className="text-xl font-medium mb-2">{title}</p>
                {isLive ? (
                  <p className="text-sm text-white/75">Transmissão ao vivo pronta para iniciar</p>
                ) : (
                  <p className="text-sm text-white/75">Nenhuma fonte de vídeo</p>
                )}
              </div>
            </div>
          )}

          {/* Live Indicator */}
          {isLive && (
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-500 px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-xs font-medium text-white">AO VIVO</span>
            </div>
          )}

          {/* Recording Indicator */}
          {isRecording && (
            <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-600 px-3 py-1 rounded-full">
              <Record className="w-3 h-3 text-white" />
              <span className="text-xs font-medium text-white">GRAVANDO</span>
            </div>
          )}

          {/* Quality Badge */}
          <div className="absolute top-4 right-4 flex gap-2">
            {isRecording && (
              <Badge variant="destructive" className="bg-red-600">
                <Record className="w-3 h-3 mr-1" />
                GRAVANDO
              </Badge>
            )}
            <Badge variant="secondary" className="bg-black/50 text-white">
              1080p
            </Badge>
          </div>

          {/* Play Button Overlay */}
          {!isPlaying && !isLive && (
            <div className="absolute inset-0 flex items-center justify-center">
              <Button
                size="lg"
                className="w-16 h-16 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm"
                onClick={togglePlay}
              >
                <Play className="w-8 h-8 text-white ml-1" />
              </Button>
            </div>
          )}

          {/* Controls Overlay */}
          <div
            className={cn(
              "absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 transition-opacity duration-300",
              showControls ? "opacity-100" : "opacity-0",
            )}
          >
            {/* Progress Bar */}
            {!isLive && (
              <div className="mb-4">
                <Slider
                  value={[currentTime]}
                  max={duration}
                  step={1}
                  className="w-full"
                  onValueChange={(value) => onTimeUpdate?.(value[0])}
                />
                <div className="flex justify-between text-xs text-white/75 mt-1">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
            )}

            {/* Control Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {/* Play/Pause */}
                <Button variant="ghost" size="sm" onClick={togglePlay} className="text-white hover:bg-white/20">
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>

                {/* Skip Controls (only for recorded videos) */}
                {!isLive && (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => skipTime(-10)}
                      className="text-white hover:bg-white/20"
                    >
                      <SkipBack className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => skipTime(10)}
                      className="text-white hover:bg-white/20"
                    >
                      <SkipForward className="w-4 h-4" />
                    </Button>
                  </>
                )}

                {/* Volume */}
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={toggleMute} className="text-white hover:bg-white/20">
                    {isMuted || volume[0] === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </Button>
                  <div className="w-20">
                    <Slider
                      value={isMuted ? [0] : volume}
                      max={100}
                      step={1}
                      onValueChange={(value) => {
                        setVolume(value)
                        setIsMuted(value[0] === 0)
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Recording Control */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleRecording}
                  className={cn("text-white hover:bg-white/20", isRecording && "text-red-400 hover:bg-red-500/20")}
                >
                  {isRecording ? <Square className="w-4 h-4" /> : <Record className="w-4 h-4" />}
                </Button>

                {/* Screenshot */}
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                  <Camera className="w-4 h-4" />
                </Button>

                {/* Download (only for recorded videos) */}
                {!isLive && (
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                    <Download className="w-4 h-4" />
                  </Button>
                )}

                {/* Share */}
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                  <Share2 className="w-4 h-4" />
                </Button>

                {/* Settings */}
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                  <Settings className="w-4 h-4" />
                </Button>

                {/* Fullscreen */}
                <Button variant="ghost" size="sm" onClick={toggleFullscreen} className="text-white hover:bg-white/20">
                  {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  )
}
