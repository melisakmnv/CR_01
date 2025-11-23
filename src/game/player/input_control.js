
export const keys = {
    JUMPING_KEY: "ShiftRight",
    SLIDING_KEY: "ShiftLeft",
}

export default class InputHandler {
    constructor(player) {
        this.player = player;
        this.keys = []

        window.addEventListener("keydown", (event) => {

            if ((
                event.code === keys.JUMPING_KEY ||
                event.code === keys.SLIDING_KEY
            )
                && this.keys.indexOf(event.code) === -1
            ) {
                this.keys.push(event.code)
            } 
            else if (event.key === "d") this.player.debug.hitbox = !this.player.debug.hitbox;
            else if (event.key === "a") this.player.debug.animation = !this.player.debug.animation;
        })

        window.addEventListener("keyup", (event) => {
            if (
                event.code === keys.JUMPING_KEY ||
                event.code === keys.SLIDING_KEY
            ) {
                this.keys.splice(this.keys.indexOf(event.code), 1)
            }
        })
    }
}

