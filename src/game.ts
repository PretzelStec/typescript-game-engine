import { Entities } from './engine/entities.js';
import { Entity } from './engine/entity.js';
import { WASDController } from './controllers/index.js';
import { BoxPainter } from './painters/index.js';
import { AlertCollision } from './collision/index.js';
import { BoundingColliders } from './canvas/bounding-colliders.js';
import { getCanvas } from './canvas/setup.js';
import { NPCStateMachine } from './state-machines/index.js';

const { canvas, ctx } = getCanvas();

const entities = new Entities();
BoundingColliders.forEach((collider) => entities.push(collider));

const player = new Entity()
    .setIsPlayer()
    .setPosition({ x: 200, y: 200 })
    .setController((entity: Entity) => new WASDController(entity))
    .setPainter((entity: Entity) => new BoxPainter(ctx, entity))
    .addCollision("player-alert-collision", (entity: Entity) => new AlertCollision(entity))
    .setHeight(50)
    .setWidth(50)
    .setSpeed(1000);

entities.push(player);

const test = new Entity()
    .setPosition({ x: canvas.width, y: canvas.height - 50 })
    .setPainter((entity: Entity) => new BoxPainter(ctx, entity, "blue"))
    .setStateMachine((entity: Entity) => new NPCStateMachine(entity))
    .setHeight(50)
    .setWidth(50)
    .setSpeed(500);

entities.push(test);

// --- Game Loop ---
let lastTime: number = 0;

function gameLoop(timestamp: number): void {
    const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
    lastTime = timestamp;

    update(dt);
    draw();

    requestAnimationFrame(gameLoop);
}

function update(dt: number): void {
    entities.update(dt);
    entities.checkCollisions();
}

function draw(): void {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    entities.draw();
}

requestAnimationFrame(gameLoop);
