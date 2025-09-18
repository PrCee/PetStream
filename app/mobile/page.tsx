"use client"

import { useState } from "react"
import { LoginScreen } from "@/components/mobile/login-screen"
import { PetListScreen } from "@/components/mobile/pet-list-screen"
import { TripTrackingScreen } from "@/components/mobile/trip-tracking-screen"
import { VideoPlayer } from "@/components/mobile/video-player"

type Screen = "login" | "pets" | "trip" | "video"

export default function MobilePage() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("login")

  const renderScreen = () => {
    switch (currentScreen) {
      case "login":
        return <LoginScreen />
      case "pets":
        return <PetListScreen />
      case "trip":
        return <TripTrackingScreen />
      case "video":
        return <VideoPlayer petName="Bella" onBack={() => setCurrentScreen("trip")} />
      default:
        return <LoginScreen />
    }
  }

  return (
    <div className="mobile-app">
      {renderScreen()}

      {/* Debug Navigation - Remove in production */}
      <div className="fixed bottom-4 left-4 right-4 z-50">
        <div className="glass-card p-2 flex gap-2 justify-center">
          <button
            onClick={() => setCurrentScreen("login")}
            className="px-3 py-1 text-xs rounded bg-primary/20 text-primary"
          >
            Login
          </button>
          <button
            onClick={() => setCurrentScreen("pets")}
            className="px-3 py-1 text-xs rounded bg-primary/20 text-primary"
          >
            Pets
          </button>
          <button
            onClick={() => setCurrentScreen("trip")}
            className="px-3 py-1 text-xs rounded bg-primary/20 text-primary"
          >
            Viagem
          </button>
          <button
            onClick={() => setCurrentScreen("video")}
            className="px-3 py-1 text-xs rounded bg-primary/20 text-primary"
          >
            Vídeo
          </button>
        </div>
      </div>
    </div>
  )
}
