import { Car } from './Car.js';
import { Road } from './Road.js';

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width = window.innerWidth;
        this.height = canvas.height = window.innerHeight;

        this.car = new Car(this);
        this.road = new Road(this);

        this.isRunning = false;
        this.score = 0;
        this.lastTime = 0;

        this.ui = {
            startScreen: document.getElementById('start-screen'),
            gameOverScreen: document.getElementById('game-over-screen'),
            hud: document.getElementById('hud'),
            scoreEl: document.getElementById('score'),
            finalScoreEl: document.getElementById('final-score'),
            startBtn: document.getElementById('start-btn'),
            restartBtn: document.getElementById('restart-btn')
        };

        this.resize();
        window.addEventListener('resize', () => this.resize());

        this.ui.startBtn.addEventListener('click', () => this.start());
        this.ui.restartBtn.addEventListener('click', () => this.restart());

        // Initial render
        this.road.draw(this.ctx);
        this.car.draw(this.ctx);
    }

    resize() {
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;
    }

    start() {
        this.isRunning = true;
        this.score = 0;
        this.ui.startScreen.classList.add('hidden');
        this.ui.gameOverScreen.classList.add('hidden');
        this.ui.hud.classList.remove('hidden');

        requestAnimationFrame((t) => {
            this.lastTime = t;
            this.gameLoop(t);
        });
    }

    restart() {
        this.car.reset();
        this.road.reset();
        this.start();
    }

    gameOver() {
        this.isRunning = false;
        this.ui.hud.classList.add('hidden');
        this.ui.gameOverScreen.classList.remove('hidden');
        this.ui.finalScoreEl.innerText = Math.floor(this.score);
    }

    gameLoop(timestamp) {
        if (!this.isRunning) return;

        let deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;

        // Prevent huge delta jumps (e.g. tab switching or startup lags)
        if (deltaTime > 100) deltaTime = 100;

        this.update(deltaTime);
        this.draw();

        requestAnimationFrame((t) => this.gameLoop(t));
    }

    update(deltaTime) {
        this.road.update(deltaTime, this.car.speed);
        this.car.update(deltaTime);

        // Score based on distance/time
        this.score += (this.car.speed * deltaTime) / 100;
        this.ui.scoreEl.innerText = Math.floor(this.score);

        // Collision detection
        if (this.road.checkCollision(this.car)) {
            this.gameOver();
        }
    }

    draw() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.road.draw(this.ctx);
        this.car.draw(this.ctx);
    }
}
