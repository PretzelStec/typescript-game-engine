import { Entity } from './entity.js';

export class Entities {
    private _entities: Entity[] = [];

    update(dt: number): void {
        this._entities.forEach((entity) => {
            entity.update(dt);
        });
    }

    draw(): void {
        this._entities.forEach((entity) => {
            entity.draw();
        });
    }

    checkCollisions(): void {
        this._entities.forEach((entity: Entity, index: number) => {
            this._entities.slice(index+1).forEach((otherEntity: Entity) => {
                const aCollisions = entity.getCollisions();
                const bCollisions = otherEntity.getCollisions();

                for (const [aId, aColl] of Object.entries(aCollisions)) {
                    for (const [bId, bColl] of Object.entries(bCollisions)) {
                        if (aColl.y + aColl.height <= bColl.y) continue;
                        if (aColl.y >= bColl.y + bColl.height) continue;
                        if (aColl.x + aColl.width <= bColl.x) continue;
                        if (aColl.x >= bColl.x + bColl.width) continue;

                        entity.onCollision(aId, otherEntity);
                        otherEntity.onCollision(bId, entity);
                    }
                }
           });
        });
    }

    push(entity: Entity): void {
        this._entities.push(entity);
    }
}
