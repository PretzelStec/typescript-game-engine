import { getCanvas } from "../canvas/setup.js";
import { AlertCollision } from "../collision/index.js";
import { FollowController, PatrolController } from "../controllers/index.js";
import { Entity } from "../engine/entity.js";
import { State, StateMachine } from "../engine/state-machine.js";

export const NPC_COLLISION_IDS = {
    NPC_ALERT: "npc-alert",
    WALL: "npc-wall",
} as const;

export class NPCStateMachine implements StateMachine {
    private _entity: Entity;

    private _state: keyof typeof this._stateObjects;

    private _stateObjects: {
        "PATROLLING": NPCPatrollingState;
        "IDLE": NPCIdleState;
        "FOLLOWING": NPCFollowingState;
    }

    constructor(entity: Entity, alertSize: number = 500) {
        this._entity = entity;
        this._state = "IDLE";

        this._stateObjects = {
            "PATROLLING": new NPCPatrollingState(
                this._entity,
                new PatrolController(this._entity, [
                    { x: 0, y: 0 },
                    { x: 0, y: getCanvas().canvas.height - entity.height },
                    { x: getCanvas().canvas.width, y: getCanvas().canvas.height - entity.height },
                ]),
                new AlertCollision(this._entity, alertSize, alertSize),
            ),
            "IDLE": new NPCIdleState(0, 2),
            "FOLLOWING": new NPCFollowingState(this._entity, new FollowController(this._entity, 600)),
        };

        this._stateObjects["PATROLLING"].onTargetReached(() => {
            this.setState("IDLE");
        });

        this._stateObjects["PATROLLING"].onPursuit((otherEntity) => {
            if (!otherEntity.isPlayer) return;
            if (this._state === "FOLLOWING") return;
            
            this._stateObjects["FOLLOWING"].setTarget(otherEntity);
            this.setState("FOLLOWING");
        });

        this._stateObjects["IDLE"].onIdleComplete(() => {
            this.setState("PATROLLING");
        });

        this._stateObjects["FOLLOWING"].onOutOfRange(() => {
            this.setState("PATROLLING");
        });

        this.setState("PATROLLING");
    }

    setState(state: keyof typeof this._stateObjects) {
        this._stateObjects[this._state].exit();
        this._state = state;
        this._stateObjects[this._state].enter();
    }

    update(dt: number): void {
        this._stateObjects[this._state].update(dt);
    }
}

class NPCPatrollingState implements State {
    controller: PatrolController;
    collision: AlertCollision;
    entity: Entity;

    constructor(entity: Entity, controller: PatrolController, collision: AlertCollision) {
        this.controller = controller;
        this.collision = collision;
        this.entity = entity;
        this.entity.addCollision(NPC_COLLISION_IDS.NPC_ALERT, (_) => this.collision)
    }

    enter() {
        this.entity.setController((_) => this.controller);
        this.controller.enable();
    }

    exit() {
        this.controller.disable();
    }

    update(_: number) { }

    onTargetReached(fn: () => void) {
        this.controller.on("target-reached", fn);
    }

    onPursuit(fn: (entity: Entity) => void) {
        this.collision.onAlert(fn);
    }
}

class NPCIdleState implements State {
    private _idleTime: number;
    private _duration: number;
    private _callback: (() => void) | null;

    constructor(idleTime: number, duration: number) {
        this._callback = null;
        this._idleTime = idleTime;
        this._duration = duration;
    }

    update(dt: number) {
        this._idleTime += dt;
        if (this._idleTime >= this._duration) {
            if (this._callback !== null) this._callback();
        }
    }

    enter() {
        this._idleTime = 0;
    }

    exit() { }

    onIdleComplete(fn: () => void) {
        this._callback = fn;
    }
}

class NPCFollowingState implements State {
    controller: FollowController
    entity: Entity;
    targetEntity: Entity | undefined;

    constructor(entity: Entity, controller: FollowController) {
        this.controller = controller;
        this.entity = entity;
    }

    setTarget(entity: Entity) {
        this.targetEntity = entity;
    }

    enter() {
        this.entity.setController((_) => this.controller);
        
        if (this.targetEntity === undefined) return;
        this.controller.setTarget(this.targetEntity);
        this.controller.enable();
    }

    exit() {
        this.targetEntity = undefined;
        this.controller.disable();
    }

    update(_: number) { }

    onOutOfRange(fn: () => void) {
        this.controller.on("out-of-range", fn);
    }
}
