import { Entity } from "../engine/entity.js";
import { Collision } from "../engine/collision.js";

export class WallCollision implements Collision {
    private _entity: Entity;
    private _isStatic: boolean;

    get x() { return this._entity.x; }
    set x(val: number) { this._entity.x = val; }
    get y() { return this._entity.y; }
    set y(val: number) { this._entity.y = val; }
    get width() { return this._entity.width; }
    get height() { return this._entity.height; }

    constructor(entity: Entity, isStatic: boolean = false) {
        this._isStatic = isStatic;
        this._entity = entity;
    }

    onCollision(otherEntity: Entity) {
        if (this._isStatic) return;

        const aBottom = this.y + this.height;
        const aTop = this.y;
        const aLeft = this.x;
        const aRight = this.x + this.width;
        const bBottom = otherEntity.y + otherEntity.height
        const bTop = otherEntity.y;
        const bLeft = otherEntity.x;
        const bRight = otherEntity.x + otherEntity.width;

        const overlapX = Math.min(aRight - bLeft, bRight - aLeft);
        const overlapY = Math.min(aBottom - bTop, bBottom - aTop);

        if(overlapX < overlapY) {
            const sign = this.x < otherEntity.x ? -1 : 1;
            this.x += overlapX * sign;
        } else {
            const sign = this.y < otherEntity.y ? -1 : 1;
            this.y += overlapY * sign;
        }
    }

   onAlert(_: (entity: Entity) => void) {}
}
