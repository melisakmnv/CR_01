import { Jelly } from "./items/item.js";
import { Player } from "./player/player.js";

export class Game {
    constructor(width, height) {

        this.width = width;
        this.height = height;
        this.gameMode = "dev"; // dev // test // prod
        this.gameSpeed = 1.5;
        this.groundMargin = 120;

        this.player = new Player(this);
        this.background = null;

        // ITEMS //
        // DEV jelly (only active in dev mode)
        this.jelly = new Jelly(this);

        // PROD jelly spawner
        this.jellies = [];
        this.jellyTimer = 0;
        this.jellyInterval = 1000;

        this.potion = null;

        // ENEMIES //
        this.enemy = null;
        this.enemies = [];
        this.enemyTimer = 0;
        this.enemyInterval = 2000;

        // PARTICLES //
        this.particles = [];

        // UI //
        this.ui = null;
        this.floatingMessages = [];
    }

    update(deltaTime) {
        this.player.update(deltaTime)

        // ----------------------------------------------------
        // DEVELOPMENT MODE — single jelly only
        // ----------------------------------------------------
        if (this.gameMode === "dev") {
            this.jelly.update(deltaTime);

            // Respawn debug jelly
            if (this.jelly.markedForDeletion) {
                this.jelly = new Jelly(this);
            }

            return;
        }

        // ----------------------------------------------------
        // PRODUCTION MODE — multiple jellies[]
        // ----------------------------------------------------
        this.jellies.forEach(jelly => jelly.update(deltaTime));
        this.jellies = this.jellies.filter(j => !j.markedForDeletion);

        // SPAWNING SYSTEM
        if (this.jellyTimer > this.jellyInterval) {
            this.addJelly();
            this.jellyTimer = 0;
        } else {
            this.jellyTimer += deltaTime;
        }

    }

    draw(context) {

        this.player.draw(context)

        if (this.gameMode === "dev") {
            this.jelly.draw(context);
        } else {
            this.jellies.forEach(jelly => jelly.draw(context));
        }
    }

    // ADD ITEMS //

    addJelly() {
        if (this.gameMode === "dev") return;
        this.jellies.push(new Jelly(this));
    }

    addEnemy() {

    }

}