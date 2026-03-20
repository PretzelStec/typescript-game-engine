import { Entity } from "../engine/entity.js";
import { Collision } from "../engine/collision.js";

export class AlertCollision implements Collision {
    private _entity: Entity;
    private _widthOverride: number | null;
    private _heightOverride: number | null;
    private _callbacks: ((entity: Entity) => void)[];

    get x() { return this._entity.x - ((this.width - this._entity.width) / 2); }
    get y() { return this._entity.y - ((this.height - this._entity.height) / 2); }
    get width() { return this._widthOverride ?? this._entity.width; }
    get height() { return this._heightOverride ?? this._entity.height; }

    constructor(entity: Entity, width?: number, height?: number) {
        this._entity = entity;
        this._widthOverride = width ?? null;
        this._heightOverride = height ?? null;
        this._callbacks = [];
    }

    onAlert(fn: (otherEntity: Entity) => void) {
        this._callbacks.push(fn);
    }

    onCollision(otherEntity: Entity) {
        this._callbacks.forEach((cb) => cb(otherEntity));
    }
}
