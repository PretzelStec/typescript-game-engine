import { Coordinate, Entity } from '../engine/entity.js';
import { Controller } from '../engine/controller.js';

export type PatrolControllerEvent = "target-reached";

export class PatrolController implements Controller {
    private _targets: Coordinate[];
    private _entity: Entity;
    private _state: "back" | "forth" = "forth";
    private _disabled: boolean;
    private _index: number;
    private _eventHandlers: Record<string, () => void>;
    readonly events: PatrolControllerEvent[];

    constructor(entity: Entity, targets: Coordinate[]) {
        this._disabled = false;
        this._index = 1;
        this._targets = [{ x: entity.x, y: entity.y }, ...targets];
        this._entity = entity;
        this._eventHandlers = {};
        this.events = ["target-reached"];
    }

    update(dt: number): void {
        if(this._disabled) return;

        const target = this._targets[this._index];

        const dx = target.x - this._entity.x;
        const dy = target.y - this._entity.y;
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < 5) {
            if (this._state === "forth") {
                if (this._index > 0 && this._index === this._targets.length - 1) {
                    this._state = "back";
                    return;
                }
                this._handleEvent("target-reached");
                this._index++;
            } else {
                if (this._index === 0) {
                    this._state = "forth";
                    return;
                }
                this._handleEvent("target-reached");
                this._index--;
            }
            return;
        }
        this._entity.moveX(dt, dx/dist);
        this._entity.moveY(dt, dy/dist);
    }

    private _handleEvent(event: PatrolControllerEvent): void {
        if (this._eventHandlers[event]) {
            this._eventHandlers[event]();
        }
    }

    on(event: PatrolControllerEvent, fn: () => void) {
        this._eventHandlers[event] = fn;
    }

    disable() {
        this._disabled = true;
    }

    enable() {
        this._disabled = false;
    }
}
