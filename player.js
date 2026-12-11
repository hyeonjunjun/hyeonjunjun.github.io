// play / pause button for the p5 sketch on this page.
// each sketch calls noLoop() at the end of setup(), so it waits for this button.

let button = document.getElementById("toggle");
let pausedSounds = []; // songs we paused, so we can start them again

button.addEventListener("click", function () {
    if (isLooping()) {
        // pause: stop drawing
        noLoop();

        // noLoop() doesn't stop music, so pause any sound that's playing
        pausedSounds = [];
        for (let sound of document.querySelectorAll("audio")) {
            if (!sound.paused) {
                sound.pause();
                pausedSounds.push(sound);
            }
        }

        button.textContent = "(play)";
    } else {
        // play: start drawing again, and any music we paused
        loop();
        for (let sound of pausedSounds) {
            sound.play();
        }

        button.textContent = "(pause)";
    }
});
