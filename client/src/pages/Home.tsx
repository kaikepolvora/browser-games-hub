import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Gamepad2, Zap, Trophy } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

/**
 * Design Philosophy: Arcade Retrô Futurista
 * - Hero section com background neon e efeito parallax
 * - Grid de jogos com cards interativos
 * - Espaço para publicidades integrado naturalmente
 * - Tipografia Orbitron para títulos (geométrica, futurista)
 * - Animações pulsantes e efeitos de glitch
 */

interface Game {
  id: string;
  title: string;
  description: string;
  color: string;
  icon: string;
}

const games: Game[] = [
  {
    id: "platformer",
    title: "PIXEL JUMP",
    description: "Plataforma clássica com desafios",
    color: "from-purple-500 to-pink-500",
    icon: "🎮",
  },
  {
    id: "flappy",
    title: "NEON FLYER",
    description: "Voe entre os obstáculos",
    color: "from-cyan-400 to-blue-500",
    icon: "🚀",
  },
  {
    id: "snake",
    title: "CYBER SNAKE",
    description: "Clássico com visual futurista",
    color: "from-green-400 to-emerald-500",
    icon: "🐍",
  },
  {
    id: "breakout",
    title: "BRICK BLAST",
    description: "Quebre todos os blocos",
    color: "from-orange-400 to-red-500",
    icon: "🧱",
  },
  {
    id: "memory",
    title: "MEMORY GRID",
    description: "Teste sua memória",
    color: "from-indigo-500 to-purple-500",
    icon: "🧠",
  },
  {
    id: "pong",
    title: "NEON PONG",
    description: "Duelo de reflexos",
    color: "from-pink-500 to-rose-500",
    icon: "🏓",
  },
];

export default function Home() {
  const [, setLocation] = useLocation();
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [hoveredGame, setHoveredGame] = useState<string | null>(null);

  const handlePlayGame = (gameId: string) => {
    setLocation(`/game/${gameId}`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground scanlines">
      {/* Header/Navigation */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-black neon-text text-accent">
              ▶ ARCADE
            </div>
            <div className="text-sm font-mono text-muted-foreground">
              GAMING HUB
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <button className="text-sm font-mono hover:text-accent transition-colors">
              JOGOS
            </button>
            <button className="text-sm font-mono hover:text-accent transition-colors">
              RANKING
            </button>
            <button className="text-sm font-mono hover:text-accent transition-colors">
              SOBRE
            </button>
          </nav>
          <Button
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-mono font-bold"
            size="sm"
          >
            JOGAR
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: "url('/images/hero-arcade.png')",
            backgroundAttachment: "fixed",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />

        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* Animated title */}
            <div className="mb-6 inline-block">
              <div className="text-6xl md:text-7xl font-black neon-text text-accent mb-2 animate-pulse">
                ARCADE
              </div>
              <div className="text-4xl md:text-5xl font-black neon-text text-secondary mb-4">
                GAMING HUB
              </div>
            </div>

            <p className="text-lg md:text-xl font-mono text-muted-foreground mb-8 leading-relaxed">
              Mergulhe em um universo de jogos clássicos com visual futurista.
              <br />
              Desafie seus reflexos, quebre recordes e domine o ranking.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-mono font-bold text-base neon-border"
              >
                <Gamepad2 className="mr-2 h-5 w-5" />
                COMEÇAR A JOGAR
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-border text-foreground hover:bg-border/10 font-mono font-bold text-base"
              >
                <Trophy className="mr-2 h-5 w-5" />
                VER RANKING
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8">
              <div className="p-4 bg-card/50 border border-border rounded-sm">
                <div className="text-2xl md:text-3xl font-black text-accent">
                  6+
                </div>
                <div className="text-xs md:text-sm font-mono text-muted-foreground">
                  JOGOS
                </div>
              </div>
              <div className="p-4 bg-card/50 border border-border rounded-sm">
                <div className="text-2xl md:text-3xl font-black text-secondary">
                  ∞
                </div>
                <div className="text-xs md:text-sm font-mono text-muted-foreground">
                  DIVERSÃO
                </div>
              </div>
              <div className="p-4 bg-card/50 border border-border rounded-sm">
                <div className="text-2xl md:text-3xl font-black text-accent">
                  100%
                </div>
                <div className="text-xs md:text-sm font-mono text-muted-foreground">
                  GRÁTIS
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advertisement Space 1 */}
      <section className="py-12 border-y border-border bg-card/30">
        <div className="container">
          <div
            className="h-32 md:h-24 bg-cover bg-center rounded-sm border-2 border-border flex items-center justify-center relative overflow-hidden"
            style={{
              backgroundImage: "url('/images/ad-space-neon.png')",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-background/80" />
            <div className="relative z-10 text-center">
              <p className="text-xs md:text-sm font-mono text-muted-foreground">
                ESPAÇO PUBLICITÁRIO
              </p>
              <p className="text-xs font-mono text-muted-foreground/70">
                Publicidade aqui
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Games Grid */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-black neon-text text-accent mb-2">
              SELECIONE SEU JOGO
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-accent to-secondary" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game) => (
              <div
                key={game.id}
                onMouseEnter={() => setHoveredGame(game.id)}
                onMouseLeave={() => setHoveredGame(null)}
                onClick={() => setSelectedGame(game.id)}
                className="group cursor-pointer"
              >
                <Card className="relative overflow-hidden bg-card border-border hover:border-accent transition-all duration-300 h-full">
                  {/* Background pattern */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: "url('/images/game-cards-bg.png')",
                      backgroundSize: "cover",
                    }}
                  />

                  {/* Hover glow effect */}
                  {hoveredGame === game.id && (
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-secondary/20 animate-pulse" />
                  )}

                  <div className="relative z-10 p-6 h-full flex flex-col">
                    {/* Icon */}
                    <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {game.icon}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-black neon-text text-accent mb-2 group-hover:text-secondary transition-colors">
                      {game.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm font-mono text-muted-foreground mb-6 flex-grow">
                      {game.description}
                    </p>

                    {/* Play Button */}
                    <Button
                      onClick={() => handlePlayGame(game.id)}
                      className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-mono font-bold group-hover:shadow-lg group-hover:shadow-accent/50 transition-all"
                      size="sm"
                    >
                      <Zap className="mr-2 h-4 w-4" />
                      JOGAR AGORA
                    </Button>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advertisement Space 2 */}
      <section className="py-12 border-y border-border bg-card/30">
        <div className="container">
          <div
            className="h-32 md:h-24 bg-cover bg-center rounded-sm border-2 border-border flex items-center justify-center relative overflow-hidden"
            style={{
              backgroundImage: "url('/images/ad-space-neon.png')",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-background/80" />
            <div className="relative z-10 text-center">
              <p className="text-xs md:text-sm font-mono text-muted-foreground">
                ESPAÇO PUBLICITÁRIO
              </p>
              <p className="text-xs font-mono text-muted-foreground/70">
                Publicidade aqui
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 bg-card/20">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-black neon-text text-accent mb-12 text-center">
            POR QUE JOGAR AQUI?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "100% GRÁTIS",
                description: "Todos os jogos são completamente gratuitos",
                icon: "💰",
              },
              {
                title: "SEM INSTALAÇÃO",
                description: "Jogue direto no navegador, sem downloads",
                icon: "⚡",
              },
              {
                title: "RANKING GLOBAL",
                description: "Compita com jogadores do mundo inteiro",
                icon: "🏆",
              },
            ].map((feature, idx) => (
              <div key={idx} className="text-center p-6 border border-border rounded-sm bg-card/50">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-black neon-text text-secondary mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm font-mono text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-black neon-text text-accent mb-4">ARCADE HUB</h4>
              <p className="text-sm font-mono text-muted-foreground">
                A melhor plataforma de jogos retrô com visual futurista
              </p>
            </div>
            <div>
              <h4 className="font-black neon-text text-secondary mb-4">LINKS</h4>
              <ul className="space-y-2 text-sm font-mono text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Sobre
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Contato
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Privacidade
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-black neon-text text-accent mb-4">REDES</h4>
              <div className="flex gap-4">
                {["Twitter", "Discord", "GitHub"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="text-sm font-mono text-muted-foreground hover:text-accent transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center">
            <p className="text-xs font-mono text-muted-foreground">
              © 2026 Arcade Gaming Hub. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
