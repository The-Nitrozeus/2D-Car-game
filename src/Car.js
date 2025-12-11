export class Car {
    constructor(game) {
        this.game = game;
        this.width = 50;
        this.height = 90;
        this.x = game.width / 2 - this.width / 2;
        this.y = game.height - this.height - 20;
        this.speed = 0.5;
        this.maxSpeed = 1.0;
        this.turnSpeed = 0.4;

        this.controls = {
            ArrowLeft: false,
            ArrowRight: false
        };

        window.addEventListener('keydown', (e) => {
            if (this.controls.hasOwnProperty(e.code)) {
                this.controls[e.code] = true;
            }
        });

        window.addEventListener('keyup', (e) => {
            if (this.controls.hasOwnProperty(e.code)) {
                this.controls[e.code] = false;
            }
        });
    }

    reset() {
        this.x = this.game.width / 2 - this.width / 2;
    }

    update(deltaTime) {
        if (this.controls.ArrowLeft) {
            this.x -= this.turnSpeed * deltaTime;
        }
        if (this.controls.ArrowRight) {
            this.x += this.turnSpeed * deltaTime;
        }

        // Boundaries
        const roadLeft = this.game.road.getLeftBoundary();
        const roadRight = this.game.road.getRightBoundary();

        if (this.x < roadLeft) this.x = roadLeft;
        if (this.x + this.width > roadRight) this.x = roadRight - this.width;
    }

    draw(ctx) {
        ctx.fillStyle = '#ff0055';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ff0055';
        ctx.fillRect(this.x, this.y, this.width, this.height);
        ctx.shadowBlur = 0;

        // Simple car details
        ctx.fillStyle = '#fff';
        ctx.fillRect(this.x + 5, this.y + 10, this.width - 10, 20); // windshield
        ctx.fillStyle = '#333';
        ctx.fillRect(this.x + 5, this.y + 60, this.width - 10, 5); // spoiler line
    }
}
