import { WallCollision } from "../collision/index.js";
import { Entity } from "../engine/entity.js";

export const BoundingColliders = [
    new Entity()
        .addCollision("wall", (entity: Entity) => new WallCollision(entity, true)),
    new Entity()
        .addCollision("wall", (entity: Entity) => new WallCollision(entity, true)),
    new Entity()
        .addCollision("wall", (entity: Entity) => new WallCollision(entity, true)),
    new Entity()
        .addCollision("wall", (entity: Entity) => new WallCollision(entity, true)),
];

export function setBoundingColliders(canvas: HTMLCanvasElement) {
     // Top
    BoundingColliders[0]
        .setPosition({x: 0, y: -10})
        .setWidth(canvas.width)
        .setHeight(10);
    // Right
    BoundingColliders[1]
        .setPosition({x: canvas.width, y: 10})
        .setHeight(canvas.height)
        .setWidth(10);
    // Bottom
    BoundingColliders[2]
        .setPosition({x: 10, y: canvas.height})
        .setWidth(canvas.width)
        .setHeight(10);
    // Left
    BoundingColliders[3]
        .setPosition({x: -10, y: 0})
        .setHeight(canvas.height)
        .setWidth(10);
}
