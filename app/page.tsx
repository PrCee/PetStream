import { GlassCard } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"
import { MapPin, Video, Clock, Heart } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Header */}
      <header className="glass border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-semibold text-foreground">PetStream</h1>
            </div>
            <Button variant="outline" className="glass-card bg-transparent">
              Entrar
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Acompanhamento Premium de Pets</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Acompanhe a jornada do seu pet com monitoramento GPS em tempo real e acesso à transmissão ao vivo. Tenha
            tranquilidade com nosso serviço premium de cuidados para pets.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <GlassCard className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Rastreamento em Tempo Real</h3>
            <p className="text-muted-foreground text-sm">
              Acompanhe a jornada do seu pet com rastreamento GPS ao vivo e atualizações de rota
            </p>
          </GlassCard>

          <GlassCard className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Video className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Transmissão ao Vivo</h3>
            <p className="text-muted-foreground text-sm">
              Assista à sessão de banho e tosa do seu pet através da nossa transmissão segura
            </p>
          </GlassCard>

          <GlassCard className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Atualizações de Status</h3>
            <p className="text-muted-foreground text-sm">
              Receba notificações instantâneas sobre o progresso dos cuidados do seu pet
            </p>
          </GlassCard>
        </div>

        {/* Demo Section */}
        <GlassCard className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">Viagem Atual</h3>
              <p className="text-muted-foreground">Sessão de banho e tosa da Bella</p>
            </div>
            <StatusBadge variant="active">Em Andamento</StatusBadge>
          </div>

          <div className="aspect-video bg-muted/50 rounded-lg flex items-center justify-center mb-6">
            <div className="text-center">
              <Video className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">A transmissão ao vivo aparecerá aqui</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Button className="flex-1">
              <MapPin className="w-4 h-4 mr-2" />
              Ver Rota
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent">
              <Video className="w-4 h-4 mr-2" />
              Assistir Transmissão
            </Button>
          </div>
        </GlassCard>
      </main>
    </div>
  )
}
