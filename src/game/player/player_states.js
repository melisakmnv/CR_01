import { keys } from "./input_control.js";

const states = {
    RUNNING: 0,
    SLIDING: 1,
    JUMPING: 2,
    FALLING: 3,
    HURT: 4,
    DEAD: 5,
}

class State {
    constructor(state, player) {
        this.state = state;
        this.player = player;
    }
}


// RUNNING STATE //
export class Running extends State {
    constructor(player) {
        super('RUNNING', player);
        this.frameX = 0;
        this.width = 200;
        this.height = 175;
        this.maxFrame = 7;
        this.image = document.getElementById("run_state");
        this.offsetX = 55
        this.offsetY = 10;
        this.hitboxWidth = 108;
        this.hitboxHeight = 160;
    }

    enter() {

        this.player.frameX = 0;
        this.player.image = this.image;
        this.player.width = this.width;
        this.player.height = this.height;
        this.player.maxFrame = this.maxFrame;
        // this.player.enableHitbox = true;
        this.player.hitbox = {
            offsetX: this.offsetX,
            offsetY: this.offsetY,
            width: this.hitboxWidth,
            height: this.hitboxHeight
        }
    }

    handleInput(input) {
        if (input.includes(keys.JUMPING_KEY)) {
            this.player.setState(states.JUMPING)
        }

        if (input.includes(keys.SLIDING_KEY)) {
            this.player.setState(states.SLIDING)
        }
    }
}


export class Sliding extends State {
    constructor(player) {
        super('SLIDING', player);
        this.frameX = 0;
        this.width = 200;
        this.height = 175;
        this.maxFrame = 9;
        this.image = document.getElementById("slide_state");
        this.offsetX = 10
        this.offsetY = 65;
        this.hitboxWidth = 120;
        this.hitboxHeight = 105;
    }

    enter() {

        this.player.frameX = 0;
        this.player.image = this.image;
        this.player.width = this.width;
        this.player.height = this.height;
        this.player.maxFrame = this.maxFrame;
        // this.player.enableHitbox = true;
        this.player.hitbox = {
            offsetX: this.offsetX,
            offsetY: this.offsetY,
            width: this.hitboxWidth,
            height: this.hitboxHeight
        }
    }

    handleInput(input) {

        if (input.includes(keys.JUMPING_KEY)) {
            this.player.setState(states.JUMPING);
            return;
        }

        // If slide key is still pressed, remain sliding
        if (input.includes(keys.SLIDING_KEY)) {
            return;
        }

        // If slide key is released and player is on ground, go back to running
        if (this.player.onGround()) {
            this.player.setState(states.RUNNING);
        }
    }
}

export class Jumping extends State {
    constructor(player) {
        super('JUMPING', player);
        this.frameX = 0;
        this.width = 200;
        this.height = 175;
        this.maxFrame = 7;
        this.image = document.getElementById("jump_state");
        this.offsetX = 30
        this.offsetY = 10;
        this.hitboxWidth = 100;
        this.hitboxHeight = 148;
    }

    enter() {

        // JUMP //
        if (this.player.onGround()) {
            this.player.velocityY -= this.player.jumpHeight
        }

        this.player.frameX = 7;
        this.player.image = this.image;
        this.player.width = this.width;
        this.player.height = this.height;
        this.player.maxFrame = this.maxFrame;
        // this.player.enableHitbox = true; this.player.enableHitbox = true;
        this.player.hitbox = {
            offsetX: this.offsetX,
            offsetY: this.offsetY,
            width: this.hitboxWidth,
            height: this.hitboxHeight
        }
    }

    handleInput(input) {

        // Jumping should switch to falling once the player has hit the peak of the jump 
        if (this.player.velocityY > this.player.gravity) {
            this.player.setState(states.FALLING)
        }

    }
}

export class Falling extends State {
    constructor(player) {
        super('FALLING', player);
        this.frameX = 0;
        this.width = 200;
        this.height = 175;
        this.maxFrame = 7;
        this.image = document.getElementById("fall_state");
        this.offsetX = 30
        this.offsetY = 10;
        this.hitboxWidth = 100;
        this.hitboxHeight = 148;
    }

    enter() {

        this.player.frameX = 0;
        this.player.image = this.image;
        this.player.width = this.width;
        this.player.height = this.height;
        this.player.maxFrame = this.maxFrame;
        // this.player.enableHitbox = true;
        this.player.hitbox = {
            offsetX: this.offsetX,
            offsetY: this.offsetY,
            width: this.hitboxWidth,
            height: this.hitboxHeight
        }
    }

    handleInput(input) {

        if (this.player.onGround()) {
            if (input.includes(keys.JUMPING_KEY)) {
                this.player.setState(states.JUMPING);
                return;
            }

            if (input.includes(keys.SLIDING_KEY)) {
                this.player.setState(states.SLIDING);
                return;
            }

            this.player.setState(states.RUNNING);
        }
    }
}

export class Hurt extends State {
    constructor(player) {
        super('HURT', player);
        this.frameX = 0;
        this.width = 200;
        this.height = 175;
        this.maxFrame = 9;
        this.image = document.getElementById("hurt_state");
    }

    enter() {
        this.player.frameX = 0;
        this.player.image = this.image;
        this.player.width = this.width;
        this.player.height = this.height;
        this.player.maxFrame = this.maxFrame;
    }

    handleInput(input) {

        if (this.player.frameX >= this.maxFrame && this.player.onGround()) {
            // this.player.setState(states.RUNNING)
        }
    }
}

export class Dead extends State {
    constructor(player) {
        super('DEAD', player);
        this.frameX = 0;
        this.width = 193;
        this.height = 175;
        this.maxFrame = 9;
        this.image = document.getElementById("dead_state");
    }

    enter() {
        this.player.frameX = 0;
        this.player.image = this.image;
        this.player.width = this.width;
        this.player.height = this.height;
        this.player.maxFrame = this.maxFrame;
    }

    handleInput(input) {

        // DONT KNOW WHAT LOGIC TO DO
    }
}