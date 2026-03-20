import { Entity } from '../engine/entity.js';
import { Painter } from '../engine/painter.js';

export class BoxPainter implements Painter {
    private _ctx: CanvasRenderingContext2D;
    private _entity: Entity;
    private _color: string;

    constructor(ctx: CanvasRenderingContext2D, entity: Entity, color: string = "red") {
        this._ctx = ctx;
        this._entity = entity;
        this._color = color;
    }

    paint(): void {
        this._ctx.fillStyle = this._color;
        this._ctx.fillRect(this._entity.x, this._entity.y, this._entity.width, this._entity.height);
    }
}
