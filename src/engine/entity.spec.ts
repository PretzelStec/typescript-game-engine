import { Entity } from "./entity";

describe("game-engine - entity", () => {
    describe("setSpeed", () => {
        it("should set speed", () => {
            const entity: Entity = new Entity();

            entity.setSpeed(2);

            expect(entity.speed).to.equal(2);
        });
    });

    describe("setPosition", () => {
        it("should set position", () => {
            const entity: Entity = new Entity();

            entity.setPosition({ x: 2, y: 3 });

            expect(entity.x).to.equal(2);
            expect(entity.y).to.equal(3);
        });
    });

    describe("setWidth", () => {
        it("should set width", () => {
            const entity: Entity = new Entity();

            entity.setWidth(2);

            expect(entity.width).to.equal(2);
        });
    });

    describe("setHeight", () => {
        it("should set height", () => {
            const entity: Entity = new Entity();

            entity.setHeight(3);

            expect(entity.height).to.equal(3);
        });
    });

    describe("setIsPlayer", () => {
        it("should set isPlayer", () => {
            const entity: Entity = new Entity();

            entity.setIsPlayer();

            expect(entity.isPlayer).to.equal(true);
        });
    });

    describe("movement", () => {
        it("should move the entity in the x direction", () => {
            const entity: Entity = new Entity();
            const testDelta = 5;
            const testSpeed = 2;
        
            entity.setSpeed(testSpeed);
            entity.setPosition({ x: 0, y: 100 });

            expect(entity.speed).to.equal(2);
            expect(entity.x).to.equal(0);
            expect(entity.y).to.equal(100);

            entity.moveX(testDelta);
            expect(entity.speed).to.equal(2);
            expect(entity.x).to.equal(10);
            expect(entity.y).to.equal(100);
        });

        it("should move the entity in the y direction", () => {
            const entity: Entity = new Entity();
            const testDelta = 5;
            const testSpeed = 2;
        
            entity.setSpeed(testSpeed);
            entity.setPosition({ x: 0, y: 100 });

            expect(entity.speed).to.equal(2);
            expect(entity.x).to.equal(0);
            expect(entity.y).to.equal(100);

            entity.moveY(testDelta);
            expect(entity.speed).to.equal(2);
            expect(entity.x).to.equal(0);
            expect(entity.y).to.equal(110);
        });
    });
});
