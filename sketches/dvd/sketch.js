// the DVD player screensaver:
// the logo bounces around, changes color every time it hits a wall,
// and every once in a while it hits the corner perfectly.

let x = 100; // top-left corner of the logo
let y = 50;
let xSpeed = 2;
let ySpeed = 2;

let logoW = 160;
let logoH = 80;
let logoColor;

let cornerHits = 0;
let flash = 0; // counts down after a corner hit

let screen; // the <div id="screen"> box (CSS makes it fill the window below the navbar)

function setup() {
    screen = document.getElementById("screen");
    let cnv = createCanvas(screen.clientWidth, screen.clientHeight);
    cnv.parent("screen"); // put the canvas inside <div id="screen"> on the page
    textFont("Arial");
    logoColor = randomColor();
}

function draw() {
    // if the box changed size (window resized), resize the canvas to match
    if (width != screen.clientWidth || height != screen.clientHeight) {
        resizeCanvas(screen.clientWidth, screen.clientHeight);
        x = constrain(x, 0, width - logoW);
        y = constrain(y, 0, height - logoH);
    }

    background(0);

    // move
    x = x + xSpeed;
    y = y + ySpeed;

    // bounce off the left / right walls
    let hitSide = false;
    if (x <= 0 || x + logoW >= width) {
        xSpeed = -xSpeed;
        hitSide = true;
    }

    // bounce off the top / bottom walls
    let hitTopOrBottom = false;
    if (y <= 0 || y + logoH >= height) {
        ySpeed = -ySpeed;
        hitTopOrBottom = true;
    }

    // new color on every bounce
    if (hitSide || hitTopOrBottom) {
        logoColor = randomColor();
    }

    // both at once = the corner!
    if (hitSide && hitTopOrBottom) {
        cornerHits = cornerHits + 1;
        flash = 120;
    }

    drawLogo(x, y);

    // corner celebration
    if (flash > 0) {
        fill(255, flash * 2);
        textAlign(CENTER, CENTER);
        textStyle(BOLD);
        textSize(32);
        text("corner!", width / 2, height / 2);
        flash = flash - 1;
    }

    // corner counter
    fill(90);
    textAlign(LEFT, BOTTOM);
    textStyle(NORMAL);
    textSize(12);
    text("corner hits: " + cornerHits, 16, height - 12);
}

// the logo: "DVD" over a flat disc with "VIDEO" on it
function drawLogo(x, y) {
    noStroke();
    fill(logoColor);
    textAlign(CENTER, CENTER);
    textStyle(BOLDITALIC);
    textSize(56);
    text("DVD", x + logoW / 2, y + 28);

    ellipse(x + logoW / 2, y + 66, logoW, 24);

    fill(0);
    textStyle(BOLD);
    textSize(12);
    text("VIDEO", x + logoW / 2, y + 67);
}

function randomColor() {
    return color(random(80, 255), random(80, 255), random(80, 255));
}
