import { Entity } from './entity.js';

export interface Collision {
    x: number;
    y: number;
    width: number;
    height: number;
    onCollision(entity: Entity): void;
    onAlert(fn: (entity: Entity) => void): void;
}
