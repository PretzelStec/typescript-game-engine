import { keys } from '../input.js';
import { Entity } from '../engine/entity.js';
import { Controller } from '../engine/controller.js';

export class WASDController implements Controller {
    private _entity: Entity;
    readonly events: string[];
    private _disabled: boolean;

    constructor(entity: Entity) {
        this._entity = entity;
        this._disabled = false;
        this.events = [];
    }

    update(dt: number): void {
        if (this._disabled) return;

        if (keys.has("KeyW")) {
            this._entity.moveY(dt, -1);
        } else if (keys.has("KeyS")) {
            this._entity.moveY(dt, 1);
        }

        if (keys.has("KeyA")) {
            this._entity.moveX(dt, -1);
        } else if (keys.has("KeyD")) {
            this._entity.moveX(dt, 1);
        }
    }

    disable() {
        this._disabled = true;
    }

    enable() {
        this._disabled = false;
    }
}
