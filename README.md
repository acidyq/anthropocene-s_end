# Anthropocene's End

A survival management simulation set in post-nuclear winter. Manage your underground shelter, allocate scarce resources, and make impossible moral decisions to ensure humanity's survival.

## 🎮 About

**Anthropocene's End** combines the resource management of *Fallout Shelter* with the moral weight of *Frostpunk*. Set years after global nuclear war, you oversee one of humanity's last underground shelters during perpetual nuclear winter.

### Core Features (Planned)
- **Resource Management**: Food, water, power, heat, and morale
- **Currency System**: Favor, salvage, precious metals, and trade goods
- **Survivor Management**: Stats, skills, needs, relationships
- **Room Construction**: Build and upgrade underground facilities
- **Scavenging Missions**: Risk vs reward in the frozen wasteland
- **Moral Events**: Choices that shape your shelter
- **Bleak Atmosphere**: Success is not prosperity. Success is survival.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The game will open at `http://localhost:3000`

## 📁 Project Structure

```
anthropocene-s_end/
├── src/
│   ├── components/       # React components
│   ├── store/           # Zustand state management (to be implemented)
│   ├── systems/         # Game systems (to be implemented)
│   ├── App.tsx
│   └── main.tsx
├── server/              # Backend scaffold (not yet connected)
├── assets/              # Game assets
├── .github/workflows/   # CI/CD for GitHub Pages
└── README.md
```

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **State**: Zustand (to be integrated)
- **Routing**: React Router v6
- **Testing**: Vitest + React Testing Library
- **Code Quality**: ESLint + Prettier
- **Deployment**: GitHub Pages

## 📦 Current Status

**MVP Phase 1 Complete:**
- ✅ Project scaffolding
- ✅ Build system configured
- ✅ Basic routing (MainMenu → Game)
- ✅ GitHub Actions CI/CD
- ✅ Backend scaffold (unused)

**Next Steps:**
- [ ] Implement Zustand store with all slices
- [ ] Create full game UI components
- [ ] Add resource management systems
- [ ] Build survivor management
- [ ] Implement room construction
- [ ] Add scavenging missions
- [ ] Create event system

## 🎯 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format with Prettier
- `npm run test` - Run tests

### Code Style

- TypeScript strict mode enabled
- Use ESLint + Prettier
- Monospace font ('Courier New')
- Dark theme aesthetic

## 📚 Design Document

See [initial_design_document.md](initial_design_document.md) for complete design specification.

## 🚢 Deployment

Configured for automatic deployment to GitHub Pages:
- Push to `main` branch triggers deployment
- Accessible at: `https://acidyq.github.io/anthropocene-s_end/`

## 📄 License

Private project. All rights reserved.

---

*"Success is not prosperity. Success is survival."*

**Version**: 0.1.0 - Initial Scaffold
**Last Updated**: 2025-10-07
