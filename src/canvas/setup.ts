import { setBoundingColliders } from "./bounding-colliders.js";

let canvas: HTMLCanvasElement;
let ctx: any;

interface GetCanvasResponse {
    canvas: HTMLCanvasElement;
    ctx: any;
}
export function getCanvas(): GetCanvasResponse {
    if (!canvas || !ctx) {
        canvasSetup();
    }
    return {
        canvas,
        ctx,
    };
}

function canvasSetup(): any {
    canvas = document.getElementById('game') as HTMLCanvasElement;
    ctx = canvas.getContext('2d')!;
    ctx.imageSmoothingEnabled = false;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    setBoundingColliders(canvas);
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        setBoundingColliders(canvas);
        ctx.imageSmoothingEnabled = false;
    });

    return ctx;
}
