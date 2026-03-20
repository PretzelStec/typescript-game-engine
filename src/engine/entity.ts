import { Collision } from './collision.js';
import { Controller } from './controller.js';
import { Painter } from './painter.js';
import { StateMachine } from './state-machine.js';

export type Coordinate = { x: number, y: number };

export class Entity {
    speed: number = 0;
    x: number = 0;
    y: number = 0;
    height: number = 50;
    width: number = 50;
    isPlayer: boolean = false;
    private controller: Controller | null = null;
    private painter: Painter | null = null;
    private collisions: Record<string, Collision> = {};
    private stateMachine: StateMachine | null = null;

    setSpeed(speed: number): this {
        this.speed = speed;
        return this;
    }

    setPosition({ x, y }: Coordinate) {
        this.x = x;
        this.y = y;
        return this;
    }

    setWidth(width: number): this {
        this.width = width;
        return this;
    }

    setHeight(height: number): this {
        this.height = height;
        return this;
    }

    setController(fn: (entity: this) => Controller | null): this {
        this.controller = fn(this);
        return this;
    }

    setPainter(fn: (entity: this) => Painter): this {
        this.painter = fn(this);
        return this;
    }

    addCollision(id: string, fn: (entity: this) => Collision): this {
        if(this.collisions[id]) throw new Error("Collision with that id already exists on entity");
        this.collisions[id] = fn(this);
        return this;
    }

    setStateMachine(fn: (entity: this) => StateMachine): this {
        this.stateMachine = fn(this);
        return this;
    }

    setIsPlayer() {
        this.isPlayer = true;
        return this;
    }

    moveX(dt: number, direction: number = 1): void {
        this.x += dt * (direction * this.speed);
    }

    moveY(dt: number, direction: number = 1): void {
        this.y += dt * (direction * this.speed);
    }

    getCollisions(): Record<string, Collision> {
        return this.collisions;
    }

    onCollision(id: keyof typeof this.collisions, entity: Entity): void {
        this.collisions[id].onCollision(entity);
    }

    onAlert(id: keyof typeof this.collisions, fn: (entity: Entity) => void) {
        this.collisions[id].onAlert(fn);
    }

    update(dt: number): void {
        this.stateMachine?.update(dt);
        this.controller?.update(dt);
    }

    draw(): void {
        this.painter?.paint();
    }
}
