export class Road {
    constructor(game) {
        this.game = game;
        this.roadWidth = 400;
        this.laneCount = 3;
        this.obstacles = [];
        this.laneMarkings = [];
        this.markingOffset = 0;
        this.spawnTimer = 0;
    }

    getLeftBoundary() {
        return (this.game.width - this.roadWidth) / 2;
    }

    getRightBoundary() {
        return (this.game.width + this.roadWidth) / 2;
    }

    reset() {
        this.obstacles = [];
        this.markingOffset = 0;
        this.spawnTimer = 0;
    }

    update(deltaTime, speed) {
        this.markingOffset += speed * deltaTime;
        if (this.markingOffset > 40) this.markingOffset = 0;

        // Spawn obstacles
        this.spawnTimer += deltaTime;
        if (this.spawnTimer > 1500) { // spawn every 1.5s approx
            this.spawnObstacle();
            this.spawnTimer = 0;
        }

        // Update obstacles
        for (let i = this.obstacles.length - 1; i >= 0; i--) {
            let obs = this.obstacles[i];
            obs.y += speed * deltaTime;
            if (obs.y > this.game.height) {
                this.obstacles.splice(i, 1);
            }
        }
    }

    spawnObstacle() {
        const laneWidth = this.roadWidth / this.laneCount;
        const lane = Math.floor(Math.random() * this.laneCount);
        const roadLeft = this.getLeftBoundary();

        const obs = {
            x: roadLeft + lane * laneWidth + (laneWidth - 40) / 2,
            y: -100,
            width: 40,
            height: 70,
            color: '#00ccff'
        };
        this.obstacles.push(obs);
    }

    checkCollision(car) {
        for (let obs of this.obstacles) {
            if (
                car.x < obs.x + obs.width &&
                car.x + car.width > obs.x &&
                car.y < obs.y + obs.height &&
                car.y + car.height > obs.y
            ) {
                return true;
            }
        }
        return false;
    }

    draw(ctx) {
        const roadLeft = this.getLeftBoundary();
        const centerX = this.game.width / 2;

        // Draw Road Physics
        ctx.fillStyle = '#444';
        ctx.fillRect(roadLeft, 0, this.roadWidth, this.game.height);

        // Draw Borders
        ctx.fillStyle = '#fff';
        ctx.fillRect(roadLeft - 10, 0, 10, this.game.height);
        ctx.fillRect(roadLeft + this.roadWidth, 0, 10, this.game.height);

        // Draw Lane Markings
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        const laneWidth = this.roadWidth / this.laneCount;

        for (let i = 1; i < this.laneCount; i++) {
            let x = roadLeft + i * laneWidth;
            for (let y = -40 + this.markingOffset; y < this.game.height; y += 80) {
                ctx.fillRect(x - 2, y, 4, 40);
            }
        }

        // Draw Obstacles
        for (let obs of this.obstacles) {
            ctx.fillStyle = obs.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = obs.color;
            ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
            ctx.shadowBlur = 0;

            // simple detail
            ctx.fillStyle = '#000';
            ctx.fillRect(obs.x + 5, obs.y + 5, obs.width - 10, 10);
        }
    }
}
