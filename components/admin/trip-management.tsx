"use client"

import { useState } from "react"
import { GlassCard } from "@/components/ui/glass-card"
import { StatusBadge } from "@/components/ui/status-badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Video, Search, Filter, Plus, Eye, Edit, MoreHorizontal, Phone, Mail, Navigation } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const trips = [
  {
    id: "TRP-001",
    petName: "Bella",
    petBreed: "Golden Retriever",
    owner: "Sarah Johnson",
    phone: "+1 (555) 123-4567",
    email: "sarah.j@email.com",
    status: "grooming",
    service: "Full Grooming",
    startTime: "2:30 PM",
    estimatedEnd: "4:00 PM",
    actualEnd: null,
    location: "Downtown Studio",
    notes: "Sensitive to loud noises",
    price: "$85",
    livestreamActive: true,
  },
  {
    id: "TRP-002",
    petName: "Max",
    petBreed: "German Shepherd",
    owner: "Mike Chen",
    phone: "+1 (555) 987-6543",
    email: "mike.chen@email.com",
    status: "in-transit",
    service: "Bath & Brush",
    startTime: "3:15 PM",
    estimatedEnd: "4:30 PM",
    actualEnd: null,
    location: "Pickup: 123 Oak St",
    notes: "Very friendly, loves treats",
    price: "$45",
    livestreamActive: false,
  },
  {
    id: "TRP-003",
    petName: "Luna",
    petBreed: "Husky",
    owner: "Emma Davis",
    phone: "+1 (555) 456-7890",
    email: "emma.davis@email.com",
    status: "completed",
    service: "Nail Trim",
    startTime: "1:00 PM",
    estimatedEnd: "2:30 PM",
    actualEnd: "2:15 PM",
    location: "Downtown Studio",
    notes: "First time customer",
    price: "$25",
    livestreamActive: false,
  },
  {
    id: "TRP-004",
    petName: "Charlie",
    petBreed: "Poodle",
    owner: "James Wilson",
    phone: "+1 (555) 321-0987",
    email: "j.wilson@email.com",
    status: "scheduled",
    service: "Full Grooming",
    startTime: "5:00 PM",
    estimatedEnd: "6:30 PM",
    actualEnd: null,
    location: "Downtown Studio",
    notes: "Regular customer, prefers quiet environment",
    price: "$95",
    livestreamActive: false,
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
    case "scheduled":
      return "default"
    default:
      return "default"
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "grooming":
      return "text-blue-600"
    case "in-transit":
      return "text-orange-600"
    case "completed":
      return "text-green-600"
    case "scheduled":
      return "text-gray-600"
    default:
      return "text-gray-600"
  }
}

export function TripManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedTrip, setSelectedTrip] = useState<(typeof trips)[0] | null>(null)

  const filteredTrips = trips.filter((trip) => {
    const matchesSearch =
      trip.petName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || trip.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Gerenciamento de Viagens</h1>
          <p className="text-muted-foreground">Monitore e gerencie todas as viagens de banho e tosa</p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nova Viagem
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Agendar Nova Viagem</DialogTitle>
              <DialogDescription>Criar um novo agendamento de banho e tosa</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pet-name">Nome do Pet</Label>
                <Input id="pet-name" placeholder="Digite o nome do pet" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="owner-name">Nome do Proprietário</Label>
                <Input id="owner-name" placeholder="Digite o nome do proprietário" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="service">Serviço</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o serviço" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full-grooming">Banho e Tosa Completo</SelectItem>
                    <SelectItem value="bath-brush">Banho e Escovação</SelectItem>
                    <SelectItem value="nail-trim">Corte de Unhas</SelectItem>
                    <SelectItem value="teeth-cleaning">Limpeza Dental</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Observações Especiais</Label>
                <Textarea id="notes" placeholder="Algum requisito especial..." />
              </div>
              <Button className="w-full">Agendar Viagem</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <GlassCard className="p-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Buscar viagens, pets ou proprietários..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os Status</SelectItem>
              <SelectItem value="scheduled">Agendado</SelectItem>
              <SelectItem value="in-transit">Em Trânsito</SelectItem>
              <SelectItem value="grooming">Em Banho e Tosa</SelectItem>
              <SelectItem value="completed">Concluído</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </GlassCard>

      {/* Trips Table */}
      <GlassCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border/50">
              <tr className="text-left">
                <th className="p-4 font-medium text-muted-foreground">ID da Viagem</th>
                <th className="p-4 font-medium text-muted-foreground">Pet e Proprietário</th>
                <th className="p-4 font-medium text-muted-foreground">Serviço</th>
                <th className="p-4 font-medium text-muted-foreground">Status</th>
                <th className="p-4 font-medium text-muted-foreground">Horário</th>
                <th className="p-4 font-medium text-muted-foreground">Preço</th>
                <th className="p-4 font-medium text-muted-foreground">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredTrips.map((trip) => (
                <tr key={trip.id} className="border-b border-border/30 hover:bg-muted/20">
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm">{trip.id}</span>
                      {trip.livestreamActive && (
                        <Badge variant="secondary" className="text-xs">
                          <Video className="w-3 h-3 mr-1" />
                          Ao Vivo
                        </Badge>
                      )}
                    </div>
                  </td>

                  <td className="p-4">
                    <div>
                      <p className="font-medium text-foreground">{trip.petName}</p>
                      <p className="text-sm text-muted-foreground">{trip.petBreed}</p>
                      <p className="text-sm text-muted-foreground">{trip.owner}</p>
                    </div>
                  </td>

                  <td className="p-4">
                    <p className="text-sm text-foreground">{trip.service}</p>
                    <p className="text-xs text-muted-foreground">{trip.location}</p>
                  </td>

                  <td className="p-4">
                    <StatusBadge variant={getStatusVariant(trip.status)}>
                      {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
                    </StatusBadge>
                  </td>

                  <td className="p-4">
                    <div className="text-sm">
                      <p className="text-foreground">
                        {trip.startTime} - {trip.estimatedEnd}
                      </p>
                      {trip.actualEnd && <p className="text-muted-foreground">Finalizado: {trip.actualEnd}</p>}
                    </div>
                  </td>

                  <td className="p-4">
                    <span className="font-medium text-foreground">{trip.price}</span>
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => setSelectedTrip(trip)}>
                        <Eye className="w-4 h-4" />
                      </Button>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Editar Viagem
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Navigation className="w-4 h-4 mr-2" />
                            Rastrear Localização
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Video className="w-4 h-4 mr-2" />
                            Iniciar Transmissão
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Trip Details Modal */}
      {selectedTrip && (
        <Dialog open={!!selectedTrip} onOpenChange={() => setSelectedTrip(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                Detalhes da Viagem - {selectedTrip.id}
                <StatusBadge variant={getStatusVariant(selectedTrip.status)}>
                  {selectedTrip.status.charAt(0).toUpperCase() + selectedTrip.status.slice(1)}
                </StatusBadge>
              </DialogTitle>
            </DialogHeader>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-foreground mb-2">Informações do Pet</h4>
                  <div className="space-y-1 text-sm">
                    <p>
                      <span className="text-muted-foreground">Nome:</span> {selectedTrip.petName}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Raça:</span> {selectedTrip.petBreed}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-foreground mb-2">Informações do Proprietário</h4>
                  <div className="space-y-1 text-sm">
                    <p>
                      <span className="text-muted-foreground">Nome:</span> {selectedTrip.owner}
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-3 h-3" />
                      {selectedTrip.phone}
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="w-3 h-3" />
                      {selectedTrip.email}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-foreground mb-2">Detalhes do Serviço</h4>
                  <div className="space-y-1 text-sm">
                    <p>
                      <span className="text-muted-foreground">Serviço:</span> {selectedTrip.service}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Preço:</span> {selectedTrip.price}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Local:</span> {selectedTrip.location}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-foreground mb-2">Horários</h4>
                  <div className="space-y-1 text-sm">
                    <p>
                      <span className="text-muted-foreground">Início:</span> {selectedTrip.startTime}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Fim Estimado:</span> {selectedTrip.estimatedEnd}
                    </p>
                    {selectedTrip.actualEnd && (
                      <p>
                        <span className="text-muted-foreground">Fim Real:</span> {selectedTrip.actualEnd}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {selectedTrip.notes && (
              <div>
                <h4 className="font-medium text-foreground mb-2">Observações Especiais</h4>
                <p className="text-sm text-muted-foreground bg-muted/30 p-3 rounded-lg">{selectedTrip.notes}</p>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <Button className="flex-1">
                <Navigation className="w-4 h-4 mr-2" />
                Rastrear Localização
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                <Video className="w-4 h-4 mr-2" />
                {selectedTrip.livestreamActive ? "Ver Transmissão" : "Iniciar Transmissão"}
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                <Edit className="w-4 h-4 mr-2" />
                Editar Viagem
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
