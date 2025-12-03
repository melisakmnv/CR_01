class Item {
    constructor(game) {
        this.game = game;

        // POSITION
        this.x = 0;
        this.y = 0;

        // SIZE
        this.width = 0;
        this.height = 0;

        // MOVEMENT
        this.speedX = 0;
        this.speedY = 0;
        this.moveEnabled = true;     // <── ENABLE/DISABLE MOVEMENT

        // ANIMATION
        this.frameX = 0;
        this.maxFrame = 0;
        this.fps = 12;
        this.frameInterval = 1000 / this.fps;
        this.frameTimer = 0;
        this.animationEnabled = false;  // <── ENABLE/DISABLE ANIMATION

        // HITBOX
        this.hitboxEnabled = true;   // <── ENABLE/DISABLE HITBOX
        this.hitbox = {
            offsetX: 0,
            offsetY: 0,
            width: 0,
            height: 0
        };

        this.markedForDeletion = false;
    }

    update(deltaTime) {
        // ----------------------------------------------------
        // MOVEMENT
        // ----------------------------------------------------
        if (this.moveEnabled) {
            this.x -= this.speedX + this.game.gameSpeed;
            this.y += this.speedY;
        }

        // ----------------------------------------------------
        // ANIMATION
        // ----------------------------------------------------
        if (this.animationEnabled && this.maxFrame > 0) {
            this.frameTimer += deltaTime;
            if (this.frameTimer > this.frameInterval) {
                this.frameTimer = 0;
                this.frameX = (this.frameX + 1) % (this.maxFrame + 1);
            }
        }

        // ----------------------------------------------------
        // DELETION
        // ----------------------------------------------------
        if (this.x + this.width < 0) this.markedForDeletion = true;
    }

    draw(context) {
        // DRAW SPRITE
        context.drawImage(
            this.image,
            this.frameX * this.width,
            0,
            this.width,
            this.height,
            this.x,
            this.y,
            this.width,
            this.height
        );

        // DRAW HITBOX
        if (this.hitboxEnabled) {
            const hb = this.hitbox;
            context.strokeStyle = "red";
            context.strokeRect(
                this.x + hb.offsetX,
                this.y + hb.offsetY,
                hb.width,
                hb.height
            );
        }
    }
}



export class Jelly extends Item {
    constructor(game) {
        super(game);

        this.image = document.getElementById("white_donut");

        this.width = 80;
        this.height = 80;

        // START POSITION
        this.x = game.width;
        this.y = game.height - game.groundMargin - this.height;

        // MOVEMENT
        this.speedX = 1;
        this.speedY = 0;
        this.point = 50;

        // ANIMATION
        this.maxFrame = 0; // <-- single frame

        // HITBOX
        this.hitbox = {
            offsetX: 0,
            offsetY: 0,
            width: 80,
            height: 67
        };
    }
}
