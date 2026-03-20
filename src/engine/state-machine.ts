export interface StateMachine {
    update(dt: number): void;
}

export interface State {
    enter(): void;
    exit(): void;
    update(dt: number): void;
}
