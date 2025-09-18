"use client"

import { GlassCard } from "@/components/ui/glass-card"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Plus } from "lucide-react"

interface Pet {
  id: string
  name: string
  breed: string
  image: string
  status: "idle" | "in-transit" | "grooming" | "completed"
  lastActivity?: string
}

const mockPets: Pet[] = [
  {
    id: "1",
    name: "Bella",
    breed: "Golden Retriever",
    image: "/golden-retriever.png",
    status: "grooming",
    lastActivity: "2 hours ago",
  },
  {
    id: "2",
    name: "Max",
    breed: "German Shepherd",
    image: "/majestic-german-shepherd.png",
    status: "completed",
    lastActivity: "1 day ago",
  },
  {
    id: "3",
    name: "Luna",
    breed: "Husky",
    image: "/majestic-husky.png",
    status: "idle",
    lastActivity: "3 days ago",
  },
]

const getStatusVariant = (status: Pet["status"]) => {
  switch (status) {
    case "grooming":
      return "active"
    case "in-transit":
      return "warning"
    case "completed":
      return "success"
    default:
      return "default"
  }
}

const getStatusText = (status: Pet["status"]) => {
  switch (status) {
    case "grooming":
      return "Em Banho e Tosa"
    case "in-transit":
      return "Em Trânsito"
    case "completed":
      return "Concluído"
    default:
      return "Disponível"
  }
}

export function PetListScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Header */}
      <header className="glass border-b border-border/50 sticky top-0 z-50">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-foreground">Meus Pets</h1>
              <p className="text-sm text-muted-foreground">Acompanhe seus amigos peludos</p>
            </div>
            <Button size="sm" className="rounded-full">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Pet List */}
      <main className="p-4 space-y-4">
        {mockPets.map((pet) => (
          <GlassCard key={pet.id} className="p-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={pet.image || "/placeholder.svg"}
                  alt={pet.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                {pet.status === "grooming" && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full animate-pulse" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-foreground truncate">{pet.name}</h3>
                  <StatusBadge variant={getStatusVariant(pet.status)}>{getStatusText(pet.status)}</StatusBadge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{pet.breed}</p>
                {pet.lastActivity && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>Última atividade: {pet.lastActivity}</span>
                  </div>
                )}
              </div>
            </div>

            {pet.status === "grooming" && (
              <div className="mt-4 pt-4 border-t border-border/50">
                <Button className="w-full" size="sm">
                  <MapPin className="w-4 h-4 mr-2" />
                  Ver Viagem ao Vivo
                </Button>
              </div>
            )}
          </GlassCard>
        ))}
      </main>
    </div>
  )
}
