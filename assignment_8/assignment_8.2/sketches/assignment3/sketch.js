let phase = 0;
let freq = 1;
let lastCycle = -1;
let clockTime;

let dragging = false;
let pressX = 0;
let pressY = 0;

function setup() {
  let cnv = createCanvas(600, 600);
  cnv.parent("sketch"); // put the canvas inside <div id="sketch"> on the page
  background(236, 232, 225);
  clockTime = hour() * 3600 + minute() * 60 + second();
  textFont("Courier New");

  // wait for the play button
  noLoop();
}

function draw() {
  noStroke();
  fill(236, 232, 225, 35);
  rect(0, 0, width, height);

  stroke(205, 198, 188);
  strokeWeight(1);
  for (let i = 0; i < 300; i++) {
    point(random(width), random(height));
  }

  if (mouseIsPressed) {
    if (dragging) {
      let moved = dist(mouseX, mouseY, pmouseX, pmouseY);
      freq = freq - moved * 0.004;
    } else {
      freq = freq + 0.02;
    }
  }

  freq = constrain(freq, 0.1, 8);

  phase = phase + TWO_PI * freq * (deltaTime / 1000);

  let cycle = floor((phase - HALF_PI) / TWO_PI);
  if (cycle > lastCycle) {
    clockTime = clockTime + (cycle - lastCycle);
    lastCycle = cycle;
  }

  let k = (TWO_PI * freq * 2) / width;

  noFill();
  stroke(0);
  strokeWeight(16);
  beginShape();
  for (let x = 0; x <= width; x += 4) {
    vertex(x, 300 - 150 * sin(phase - k * x));
  }
  endShape();

  strokeWeight(1.5);
  for (let x = 0; x <= width; x += 3) {
    let y = 300 - 150 * sin(phase - k * x);
    for (let i = 0; i < 10; i++) {
      point(x + randomGaussian(0, 6), y + randomGaussian(0, 25));
    }
  }

  let t = floor(clockTime) % 86400;
  let h = floor(t / 3600);
  let m = floor((t % 3600) / 60);
  let s = t % 60;

  noStroke();
  fill(0);
  textSize(14);
  textAlign(LEFT);
  text(nf(h, 2) + ":" + nf(m, 2) + ":" + nf(s, 2), 20, 580);
  textAlign(RIGHT);
  text(freq.toFixed(2) + " Hz", 580, 580);
}

function mousePressed() {
  dragging = false;
  pressX = mouseX;
  pressY = mouseY;
}

function mouseDragged() {
  if (dist(mouseX, mouseY, pressX, pressY) > 5) {
    dragging = true;
  }
}
