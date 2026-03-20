export interface Controller {
    update(dt: number): void;
    disable(): void;
    enable(): void;
    readonly events: string[];
}
