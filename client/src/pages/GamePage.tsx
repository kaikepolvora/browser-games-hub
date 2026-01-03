import { Button } from "@/components/ui/button";
import PixelJump from "@/components/games/PixelJump";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

/**
 * Design Philosophy: Arcade Retrô Futurista
 * - Página de jogo com layout focado no canvas
 * - Espaço para publicidades ao lado
 * - Navegação simples para voltar
 */

export default function GamePage() {
  const [, setLocation] = useLocation();
  const gameId = "platformer"; // In a real app, this would come from URL params

  return (
    <div className="min-h-screen bg-background text-foreground scanlines">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            className="text-muted-foreground hover:text-accent font-mono"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            VOLTAR
          </Button>
          <div className="text-xl font-black neon-text text-accent">
            ▶ ARCADE
          </div>
          <div className="w-20" /> {/* Spacer */}
        </div>
      </header>

      {/* Main Content */}
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Game Area */}
          <div className="lg:col-span-2">
            <PixelJump />
          </div>

          {/* Sidebar with Ads and Info */}
          <div className="space-y-6">
            {/* Advertisement */}
            <div
              className="h-96 bg-cover bg-center rounded-sm border-2 border-border flex items-center justify-center relative overflow-hidden"
              style={{
                backgroundImage: "url('/images/ad-space-neon.png')",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background/80" />
              <div className="relative z-10 text-center">
                <p className="text-xs md:text-sm font-mono text-muted-foreground">
                  PUBLICIDADE
                </p>
                <p className="text-xs font-mono text-muted-foreground/70">
                  Seu anúncio aqui
                </p>
              </div>
            </div>

            {/* Game Info */}
            <div className="bg-card border border-border rounded-sm p-6">
              <h3 className="text-lg font-black neon-text text-secondary mb-4">
                SOBRE O JOGO
              </h3>
              <div className="space-y-3 text-sm font-mono text-muted-foreground">
                <div>
                  <p className="text-xs text-muted-foreground/70">DIFICULDADE</p>
                  <p className="text-accent">⭐⭐ FÁCIL</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground/70">CATEGORIA</p>
                  <p className="text-accent">PLATAFORMA</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground/70">JOGADORES</p>
                  <p className="text-accent">1 JOGADOR</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground/70">CONTROLES</p>
                  <p className="text-accent">TECLADO</p>
                </div>
              </div>
            </div>

            {/* Advertisement 2 */}
            <div
              className="h-48 bg-cover bg-center rounded-sm border-2 border-border flex items-center justify-center relative overflow-hidden"
              style={{
                backgroundImage: "url('/images/ad-space-neon.png')",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background/80" />
              <div className="relative z-10 text-center">
                <p className="text-xs md:text-sm font-mono text-muted-foreground">
                  PUBLICIDADE
                </p>
                <p className="text-xs font-mono text-muted-foreground/70">
                  Seu anúncio aqui
                </p>
              </div>
            </div>

            {/* Share */}
            <div className="bg-card border border-border rounded-sm p-6">
              <h3 className="text-lg font-black neon-text text-secondary mb-4">
                COMPARTILHAR
              </h3>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full border-border text-foreground hover:bg-border/10 font-mono text-sm"
                >
                  📱 TWITTER
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-border text-foreground hover:bg-border/10 font-mono text-sm"
                >
                  💬 FACEBOOK
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-border text-foreground hover:bg-border/10 font-mono text-sm"
                >
                  🔗 COPIAR LINK
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Games */}
      <section className="py-12 border-t border-border bg-card/20">
        <div className="container">
          <h2 className="text-2xl font-black neon-text text-accent mb-8">
            JOGOS RELACIONADOS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { title: "NEON FLYER", icon: "🚀" },
              { title: "CYBER SNAKE", icon: "🐍" },
              { title: "BRICK BLAST", icon: "🧱" },
              { title: "MEMORY GRID", icon: "🧠" },
            ].map((game, idx) => (
              <button
                key={idx}
                className="p-4 bg-card border border-border rounded-sm hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all group"
              >
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                  {game.icon}
                </div>
                <p className="text-sm font-black neon-text text-accent">
                  {game.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-8">
        <div className="container text-center">
          <p className="text-xs font-mono text-muted-foreground">
            © 2026 Arcade Gaming Hub. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
