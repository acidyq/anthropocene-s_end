# Getting Started with Anthropocene's End

## What Has Been Created

This project has been successfully scaffolded with:

### ✅ Complete Build System
- React 18 + TypeScript + Vite
- ESLint + Prettier configured
- Production build working (160KB gzipped)
- Development server ready

### ✅ Project Structure
```
anthropocene-s_end/
├── src/
│   ├── App.tsx              # Main app with routing
│   ├── main.tsx             # Entry point
│   ├── components/
│   │   ├── MainMenu.tsx     # Start screen
│   │   └── Game.tsx         # Game view (placeholder)
│   ├── store/               # For Zustand (to add)
│   ├── systems/             # For game logic (to add)
│   └── hooks/               # Custom hooks (to add)
├── server/                  # Backend scaffold (unused)
├── .github/workflows/       # CI/CD for GitHub Pages
└── dist/                    # Build output
```

### ✅ Working Features
- Main menu with navigation
- React Router configured for GitHub Pages
- Dark theme with monospace styling
- Build and preview commands working
- GitHub Actions workflow ready

## 🚀 How to Run

### Development Mode
```bash
npm run dev
```
Opens at `http://localhost:3000`

### Production Build
```bash
npm run build
npm run preview
```

### Lint and Format
```bash
npm run lint
npm run format
```

## 📝 Next Steps

The project is ready for feature development. Here's the recommended order:

### Step 1: Type System
Create `src/systems/types.ts` with all TypeScript interfaces:
- Resource types
- Survivor types
- Room types
- Event types
- Mission types

### Step 2: Zustand Store
Create store slices in `src/store/slices/`:
- `resourceSlice.ts` - Food, water, power, heat, currencies
- `survivorSlice.ts` - Survivor management
- `roomSlice.ts` - Room construction
- `gameSlice.ts` - Game state and time
- `eventSlice.ts` - Events and choices
- `missionSlice.ts` - Scavenging missions

Then create `src/store/index.ts` to combine them.

### Step 3: Game Initialization
Create `src/systems/gameInitializer.ts`:
- Starting survivors
- Initial resources
- Command center room
- Welcome message

### Step 4: UI Components
Enhance `src/components/Game.tsx` and create:
- `game/TopHUD.tsx` - Resource/currency display
- `game/ShelterView.tsx` - Grid-based shelter
- `game/BottomBar.tsx` - Event log and controls

### Step 5: Game Loop
Add game loop logic in `Game.tsx`:
- Time progression
- Resource production/consumption
- Survivor needs
- Event triggering

## 🎨 Design Resources

See [initial_design_document.md](initial_design_document.md) for:
- Complete feature specifications
- UI/UX guidelines
- Asset requirements
- System designs

## 📦 Deployment

### Manual Deploy
```bash
git add .
git commit -m "feat: your changes"
git push origin main
```

GitHub Actions will automatically:
1. Build the project
2. Deploy to GitHub Pages
3. Make it available at `https://acidyq.github.io/anthropocene-s_end/`

### First-Time Setup
If deploying for the first time:
1. Go to repository Settings → Pages
2. Set Source to "GitHub Actions"
3. Push to main branch
4. Wait for deployment (check Actions tab)

## 🐛 Troubleshooting

### Build fails
- Run `npm install` to ensure all dependencies are installed
- Check for TypeScript errors: `npm run build`
- Verify Node version: `node --version` (should be 20+)

### Dev server won't start
- Kill any processes on port 3000
- Try `npm run dev -- --port 3001`

### Routing issues on GitHub Pages
- Verify `base` in `vite.config.ts` matches repo name
- Verify `basename` in `App.tsx` matches `base`

## 📚 Key Files

- **package.json** - Dependencies and scripts
- **vite.config.ts** - Build configuration
- **tsconfig.json** - TypeScript settings
- **.eslintrc.cjs** - Linting rules
- **index.html** - Entry HTML file
- **src/main.tsx** - React bootstrap
- **src/App.tsx** - Router and routes

## 🎯 Current Status

**Phase 1 Complete**: ✅ Project scaffolded and building

**Phase 2 In Progress**: Implement core game systems

**Phase 3 Planned**: Content, polish, and deployment

## 💡 Tips

- Use `npm run dev` for fast iteration
- Run `npm run format` before committing
- Check `PROJECT_STATUS.md` for detailed implementation checklist
- Reference `initial_design_document.md` for design decisions

## 🤝 Contributing

When adding features:
1. Create a feature branch
2. Make changes
3. Test build: `npm run build`
4. Commit with descriptive message
5. Push and verify GitHub Actions passes

---

**You're all set!** The foundation is solid. Time to build the game systems and bring this post-apocalyptic shelter to life.

*"Success is not prosperity. Success is survival."*
