import { Game } from "./game.js";

window.addEventListener("load", function () {

    const canvas = document.getElementById("canvas");
    const canvasWidth = 1600;
    const canvasHeight = 800;

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    const ctx = canvas.getContext("2d");

    const game = new Game(canvasWidth, canvasHeight);
    let lastTime = 0;


    // ============================================= //
    // =============== RUN ANIMATION =============== //
    // ============================================= //
    function animate(timeStamp) {

        // Set Deltatime //
        const deltaTime = timeStamp - lastTime;
        lastTime = timeStamp;
        
        // Clear Drawing //
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        game.update(deltaTime)
        game.draw(ctx);

        requestAnimationFrame(animate)

    }

    requestAnimationFrame(animate);
})