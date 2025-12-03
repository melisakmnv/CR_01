import InputHandler from "./input_control.js";
import { Dead, Falling, Hurt, Jumping, Running, Sliding } from "./player_states.js";

export class Player {
    constructor(game) {
        this.game = game;
        this.image = null;
        this.width = 0;
        this.height = 0;
        this.groundMargin = 120;
        this.x = 250;
        this.y = this.game.height - this.height - this.groundMargin;

        // COLLISION HITBOX ATTRIBUTES //

        this.hitbox = {
            offsetX: 0,
            offsetY: 0,
            width: 0,
            height: 0
        };

        // SPRITE FRAME ATTRIBUTES //
        this.frameX = 0;
        this.maxFrame = 0;
        this.fps = 12;
        this.frameInterval = 1000 / this.fps;
        this.frameTimer = 0;

        // MOVEMENT INPUT KEYS ATTRIBUTES //
        this.inputs = new InputHandler(this)
        this.velocityY = 0;
        this.gravity = 0.2;
        this.jumpHeight = 12;
        this.speed = 0;
        this.maxSpeed = 10;

        // STATE ATTIBUTES //
        this.states = [new Running(this), new Sliding(this), new Jumping(this), new Falling(this), new Hurt(this), new Dead(this)];
        this.setState(1);
        this.currentState.enter()

        // DEBUG //
        this.debug = {
            hitbox: true,
            spritebox: true,
            animation: true,
        };
    }

    update(deltaTime) {

        // ANIMATE SPRITE //
        if (this.debug.animation) {
            if (this.frameTimer > this.frameInterval) {
                this.frameTimer = 0;
                if (this.frameX < this.maxFrame) this.frameX++;
                else this.frameX = 0;
            } else {
                this.frameTimer += deltaTime;
            }
        }

        // SWITCHING STATES BY KEYS //
        this.currentState.handleInput(this.inputs.keys)

        // MOVEMENTS //
        this.y += this.velocityY;
        // console.log(this.velocityY)
        if (!this.onGround()) this.velocityY += this.gravity;
        else this.velocityY = 0;

        // SET VERTICAL BOUNDERY //
        if (this.y > this.game.height - this.height - this.groundMargin) this.y = this.game.height - this.height - this.groundMargin;
    }

    draw(context) {

        if (this.debug.spritebox) {
            context.strokeStyle = "blue";
            context.strokeRect(this.x, this.y, this.width, this.height);
        }

        if (this.debug.hitbox) {
            const hb = this.hitbox;
            context.strokeStyle = "red";
            context.strokeRect(this.x + hb.offsetX, this.y + hb.offsetY, hb.width, hb.height);
        }

        context.drawImage(
            this.image,
            this.frameX * this.width, 0,
            this.width, this.height,
            this.x, this.y,
            this.width, this.height
        );
    }

    onGround() {
        return this.y >= this.game.height - this.height - this.groundMargin;
    }

    setState(state) {
        this.currentState = this.states[state]
        this.currentState.enter()
    }

    checkCollision() {

    }
}