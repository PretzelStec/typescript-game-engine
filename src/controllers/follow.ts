import { Entity } from '../engine/entity.js';
import { Controller } from '../engine/controller.js';

export type FollowControllerEvent = "caught" | "out-of-range";

export class FollowController implements Controller {
    private _target: Entity | null = null;
    private _entity: Entity;
    private _disabled: boolean;
    private _maxRange: number | null = null;
    private _eventHandlers: Record<string, () => void>;
    readonly events: FollowControllerEvent[];

    constructor(entity: Entity, maxRange?: number) {
        this._disabled = false;
        this._entity = entity;
        this._eventHandlers = {};
        this.events = [];
        this._maxRange = maxRange ?? null;
    }

    setTarget(entity: Entity) {
        this._target = entity;
        return this;
    }

    update(dt: number): void {
        if(this._disabled || this._target === null) return;
        const dx = this._target.x - this._entity.x;
        const dy = this._target.y - this._entity.y;
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < 51) {
            console.log("caught");
            this._handleEvent("caught");
            return;
        }

        if (this._maxRange && dist > this._maxRange) {
            this._handleEvent("out-of-range");
            return;
        }
        this._entity.moveX(dt, dx/dist);
        this._entity.moveY(dt, dy/dist);
    }

    private _handleEvent(event: FollowControllerEvent): void {
        if (this._eventHandlers[event]) {
            this._eventHandlers[event]();
        }
    }

    on(event: FollowControllerEvent, fn: () => void) {
        this._eventHandlers[event] = fn;
    }

    disable() {
        this._disabled = true;
    }

    enable() {
        this._disabled = false;
    }
}
