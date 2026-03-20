# Stealth Game

A 2D stealth game built from scratch with a custom canvas-based engine in TypeScript.

## Architecture

The engine uses a **composition-based entity system** where behavior is injected via factories:

```
src/
├── engine/                    Core engine (interfaces + entity system)
│   ├── entity.ts              Entity class with pluggable components
│   ├── entities.ts            Entity container (update, draw, collision loops)
│   ├── controller.ts          Controller interface
│   ├── collision.ts           Collision interface
│   ├── painter.ts             Painter interface
│   └── state-machine.ts       StateMachine interface
├── controllers/               Game-side controller implementations
│   ├── index.ts               Barrel exports
│   ├── wasd.ts                Keyboard input movement
│   ├── patrol.ts              Multi-waypoint back-and-forth patrol
│   └── follow.ts              Chase a target entity
├── collision/                  Game-side collision implementations
│   ├── index.ts               Barrel exports
│   ├── wall.ts                Physics resolution (push apart)
│   └── alert.ts               Event trigger (detection zones)
├── painters/                   Game-side painter implementations
│   ├── index.ts               Barrel exports
│   ├── box.ts                 Colored rectangle (debug/testing)
│   └── sprite.ts              Spritesheet rendering (TODO)
├── state-machines/             Game-side state machine implementations
│   ├── index.ts               Barrel exports
│   └── npc.ts                 NPC behavior (patrol → idle → follow)
├── canvas/                     Canvas and viewport setup
│   ├── setup.ts               Canvas initialization and resize handling
│   └── bounding-colliders.ts  Invisible wall entities at viewport edges
├── input.ts                    Keyboard input tracking
└── game.ts                     Entry point — wires entities and runs the game loop
```

The `engine/` directory defines the contracts (interfaces) that the engine operates on. The game-side directories (`controllers/`, `collision/`, `painters/`, `state-machines/`) provide the concrete implementations. This separation means the engine is reusable without any game-specific code.

All game-side directories use **barrel exports** (`index.ts`) — consumers always import from the directory, never from individual files.

### Entity Composition

Entities are configured via factory functions that inject components:

```typescript
const player = new Entity()
    .setPosition({ x: 200, y: 200 })
    .setController((entity) => new WASDController(entity))
    .setPainter((entity) => new BoxPainter(ctx, entity))
    .setCollision((entity) => new WallCollision(entity))
    .setHeight(50)
    .setWidth(50)
    .setSpeed(1000);
```

### Game Loop

```
requestAnimationFrame → gameLoop(timestamp)
  ├── update(dt)         Controllers move entities
  ├── checkCollisions()  AABB detection + resolution
  └── draw()             Painters render entities
```

### State Machine

NPCs use state machines to transition between behaviors (patrol → idle → follow → patrol), swapping controllers dynamically. Controllers emit events that the state machine subscribes to for transitions.

## Getting Started

```bash
npm install
npm run build     # compile TypeScript to dist/
npm run watch     # auto-recompile on changes
```

Serve the project root with any static server (ES modules require HTTP):

```bash
npx serve .
```

Open `http://localhost:3000` in a browser.

## Controls

- **WASD** — move player
