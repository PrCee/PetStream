"use client"

import { cn } from "@/lib/utils"

import { GlassCard } from "@/components/ui/glass-card"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { MapPin, Video, Clock, TrendingUp, Users, Calendar, DollarSign, Activity } from "lucide-react"

const stats = [
  {
    title: "Viagens Ativas",
    value: "12",
    change: "+2 desde ontem",
    icon: MapPin,
    color: "text-primary bg-primary/10",
  },
  {
    title: "Transmissões ao Vivo",
    value: "8",
    change: "Transmitindo atualmente",
    icon: Video,
    color: "text-secondary bg-secondary/10",
  },
  {
    title: "Receita de Hoje",
    value: "R$ 2.840",
    change: "+15% desde ontem",
    icon: DollarSign,
    color: "text-accent bg-accent/10",
  },
  {
    title: "Satisfação do Cliente",
    value: "98%",
    change: "+2% este mês",
    icon: TrendingUp,
    color: "text-chart-5 bg-chart-5/10",
  },
]

const recentTrips = [
  {
    id: "1",
    petName: "Bella",
    owner: "Sarah Johnson",
    status: "grooming",
    startTime: "2:30 PM",
    estimatedEnd: "4:00 PM",
  },
  {
    id: "2",
    petName: "Max",
    owner: "Mike Chen",
    status: "in-transit",
    startTime: "3:15 PM",
    estimatedEnd: "4:30 PM",
  },
  {
    id: "3",
    petName: "Luna",
    owner: "Emma Davis",
    status: "completed",
    startTime: "1:00 PM",
    estimatedEnd: "2:30 PM",
  },
]

const getStatusVariant = (status: string) => {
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

export function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Painel</h1>
          <p className="text-muted-foreground mt-1">Bem-vindo de volta! Aqui está o que está acontecendo hoje.</p>
        </div>
        <Button className="premium-gradient text-white shadow-lg hover:shadow-xl transition-all">
          <Calendar className="w-4 h-4 mr-2" />
          Agendar Nova Viagem
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <GlassCard key={stat.title} className="p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-2">{stat.change}</p>
                </div>
                <div className={cn("p-3 rounded-xl", stat.color)}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </GlassCard>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Trips */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-foreground">Viagens Recentes</h3>
            <Button
              variant="outline"
              size="sm"
              className="border-primary/20 text-primary hover:bg-primary/5 bg-transparent"
            >
              Ver Todas
            </Button>
          </div>

          <div className="space-y-4">
            {recentTrips.map((trip) => (
              <div
                key={trip.id}
                className="flex items-center justify-between p-4 rounded-xl bg-muted/20 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
                    <Activity className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{trip.petName}</p>
                    <p className="text-sm text-muted-foreground">{trip.owner}</p>
                  </div>
                </div>

                <div className="text-right">
                  <StatusBadge variant={getStatusVariant(trip.status)}>
                    {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
                  </StatusBadge>
                  <p className="text-xs text-muted-foreground mt-1">
                    {trip.startTime} - {trip.estimatedEnd}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Quick Actions */}
        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold text-foreground mb-6">Ações Rápidas</h3>

          <div className="grid grid-cols-2 gap-4">
            <Button className="h-24 flex-col gap-3 premium-gradient text-white shadow-lg hover:shadow-xl">
              <MapPin className="w-7 h-7" />
              <span className="text-sm font-medium">Nova Viagem</span>
            </Button>

            <Button
              variant="outline"
              className="h-24 flex-col gap-3 border-secondary/30 text-secondary hover:bg-secondary/5 bg-transparent"
            >
              <Video className="w-7 h-7" />
              <span className="text-sm font-medium">Iniciar Transmissão</span>
            </Button>

            <Button
              variant="outline"
              className="h-24 flex-col gap-3 border-accent/30 text-accent hover:bg-accent/5 bg-transparent"
            >
              <Users className="w-7 h-7" />
              <span className="text-sm font-medium">Adicionar Cliente</span>
            </Button>

            <Button
              variant="outline"
              className="h-24 flex-col gap-3 border-primary/30 text-primary hover:bg-primary/5 bg-transparent"
            >
              <Clock className="w-7 h-7" />
              <span className="text-sm font-medium">Ver Agenda</span>
            </Button>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
