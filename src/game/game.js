import { Player } from "./player/player.js";

export class Game {
    constructor(width, height) {

        this.width = width;
        this.height = height;
        this.gameMode = "debug"; // dev // test // prod
        this.gameSpeed = 0;




        this.player = new Player(this);
        this.background = null;

        // ITEMS //
        this.jelly = null;
        this.jellies = [];
        this.jellyTimer = 0;
        this.jellyInterval = 2000;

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

    }

    draw(context) {
        this.player.draw(context)
    }

    // ADD ITEMS //

    addJelly() {

    }

    addEnemy() {

    }

}