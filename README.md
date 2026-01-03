# 🎮 Arcade Gaming Hub

Um site de jogos de navegador com tema **Arcade Retrô Futurista** (Synthwave), apresentando jogos clássicos com visual neon e espaço para publicidades.

## ✨ Características

- **Design Arcade Neon**: Paleta de cores vibrante (roxo, ciano, magenta) contra fundo escuro
- **Jogos Funcionais**: Pixel Jump (plataforma) com mecânicas clássicas
- **Espaço para Publicidades**: 2 áreas de anúncios integradas no layout
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Sem Instalação**: Jogue direto no navegador
- **100% Grátis**: Todos os jogos são completamente gratuitos

## 🎯 Jogos Disponíveis

1. **PIXEL JUMP** - Plataforma clássica com desafios
2. **NEON FLYER** - Voe entre os obstáculos
3. **CYBER SNAKE** - Clássico com visual futurista
4. **BRICK BLAST** - Quebre todos os blocos
5. **MEMORY GRID** - Teste sua memória
6. **NEON PONG** - Duelo de reflexos

## 🚀 Como Usar

### Desenvolvimento Local

```bash
# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm dev

# Acessar em http://localhost:3000
```

### Build para Produção

```bash
# Compilar o projeto
pnpm build

# Visualizar build de produção
pnpm preview
```

## 🎮 Controles do Pixel Jump

- **Setas Direcionais** ou **WASD**: Mover personagem
- **Pulo Automático**: Ao tocar plataformas
- **Coleta**: Colete moedas para aumentar pontos
- **Evitar**: Desvie dos inimigos

## 🛠️ Stack Tecnológico

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **Roteamento**: Wouter
- **Tipografia**: Orbitron (display) + Space Mono (corpo)
- **Renderização de Jogos**: Canvas 2D
- **Build**: Vite

## 📁 Estrutura do Projeto

```
browser_games_site/
├── client/
│   ├── public/
│   │   └── images/          # Ativos visuais (hero, cards, ads)
│   ├── src/
│   │   ├── pages/           # Páginas (Home, GamePage)
│   │   ├── components/
│   │   │   └── games/       # Componentes de jogos
│   │   ├── App.tsx          # Roteamento principal
│   │   └── index.css        # Tema e estilos globais
│   └── index.html
├── package.json
└── README.md
```

## 🎨 Design Philosophy

O site segue a filosofia **Arcade Retrô Futurista** (Synthwave):

- **Cores Neon**: Roxo (#9D4EDD), Ciano (#00D9FF), Magenta (#FF006E)
- **Tipografia Geométrica**: Orbitron para títulos (bold, futurista)
- **Efeitos Visuais**: Scanlines, glow neon, animações pulsantes
- **Layout em Camadas**: Profundidade com elementos flutuantes

## 📊 Espaço Publicitário

O site possui **2 áreas dedicadas para publicidades**:

1. **Banner Horizontal** (abaixo do hero section)
2. **Sidebar** (página de jogo individual)

Cada espaço está pronto para integração de redes de anúncios como Google AdSense, Propeller, etc.

## 🔄 Próximos Passos

- [ ] Implementar mais jogos (Snake, Flappy Bird, Memory, Breakout, Pong)
- [ ] Sistema de ranking global com localStorage
- [ ] Integração com Google AdSense
- [ ] Modo escuro/claro (theme switcher)
- [ ] Compartilhamento em redes sociais
- [ ] Notificações de novo recorde
- [ ] Multiplayer local (Pong)

## 📝 Licença

MIT - Sinta-se livre para usar e modificar este projeto.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se livre para abrir issues ou pull requests.

---

**Desenvolvido com ❤️ para jogadores retrô e amantes de arcade**
