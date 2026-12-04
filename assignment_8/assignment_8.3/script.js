function setup() {
    let cnv = createCanvas(windowWidth, windowHeight);
    cnv.parent('p5canvas');
}

function draw() {
    // background(220);

    noFill()
    stroke("green")
    rect(mouseX, mouseY, 75, 50)
}