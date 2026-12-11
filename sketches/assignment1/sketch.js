// canvas size
let W = 800;
let H = 1080;
let horizonY = 551; // where the sky meets the sea

function setup() {
  let cnv = createCanvas(W, H);
  cnv.parent("sketch"); // put the canvas inside <div id="sketch"> on the page
  noStroke();
  noLoop();
}

function draw() {
  drawSky();
  drawSea();

  drawCypress(45, 548);
  drawPole(157, 548, 123);
  drawHedge(110, 540);
  drawHouse(-25, 460, 90, 91);

  drawPineTree(281, 575);
  drawHouse(312, 425, 140, 126);

  drawPalm(222, 546, 66);
  drawPalm(238, 543, 50);

  drawLampGlow(192, 476);

  drawGrassLeft();
  drawPath();
  drawGrassRight();

  drawCar(96, 540, 92, 46);
  drawPerson(267, 613);

  drawTree(568, 780);

  drawColorTint();
}

// sky gradient, dark blue at top fading to purple/pink near the horizon
function drawSky() {
  for (let y = 0; y < horizonY; y++) {
    let c = lerpColor(color(50, 70, 160), color(170, 160, 215), y / horizonY);
    stroke(c);
    line(0, y, W, y);
  }
  noStroke();
}

// sea: one flat band of color just above the horizon
function drawSea() {
  fill(0, 105, 148);
  rect(0, horizonY - 46, W, 46);
}

// a cypress tree
function drawCypress(x, baseY) {
  fill(16, 24, 34);
  triangle(x - 14, baseY, x + 14, baseY, x, baseY - 140);
  triangle(x - 10, baseY - 90, x + 10, baseY - 90, x, baseY - 237);
}

// a utility pole with two wires running across the road
function drawPole(x, baseY, h) {
  fill(20, 18, 24);
  rect(x - 3, baseY - h, 6, h);
  stroke(20, 18, 24);
  line(0, baseY - h - 60, x, baseY - h + 10);
  line(0, baseY - h - 30, x, baseY - h + 30);
  noStroke();
}

// a low hedge made from a few overlapping circles
function drawHedge(x, y) {
  fill(22, 34, 24);
  ellipse(x - 30, y, 60, 40);
  ellipse(x, y - 10, 70, 45);
  ellipse(x + 35, y, 55, 35);
}

// a house
function drawHouse(x, y, w, h) {
  fill(72, 64, 92);
  rect(x, y, w, h);
  fill(48, 42, 66);
  triangle(x - 5, y, x + w + 5, y, x + w / 2, y - 30);
  fill(255, 210, 150);
  rect(x + w * 0.68, y + h - 46, 14, 18);
}

// a round pine tree made from overlapping circles
function drawPineTree(x, baseY) {
  fill(18, 32, 30);
  ellipse(x - 20, baseY - 30, 50, 40);
  ellipse(x, baseY - 60, 60, 50);
  ellipse(x + 20, baseY - 40, 50, 40);
  ellipse(x, baseY - 100, 45, 40);
  ellipse(x - 10, baseY - 130, 35, 30);
}

// a palm tree
function drawPalm(x, baseY, h) {
  fill(40, 28, 20);
  quad(x - 3, baseY, x - 1, baseY - h, x + 2, baseY - h, x + 4, baseY);

  let topX = x;
  let topY = baseY - h;
  fill(16, 28, 22);
  triangle(topX, topY, topX - 25, topY - 8, topX - 22, topY + 6);
  triangle(topX, topY, topX - 15, topY - 22, topX - 3, topY - 20);
  triangle(topX, topY, topX + 5, topY - 24, topX + 18, topY - 14);
  triangle(topX, topY, topX + 24, topY - 5, topX + 22, topY + 8);
  triangle(topX, topY, topX + 10, topY + 15, topX - 8, topY + 15);
}

// the streetlamp glow
function drawLampGlow(x, y) {
  blendMode(ADD);
  fill(255, 150, 60, 50);
  ellipse(x, y, 68, 40);
  fill(255, 170, 80, 90);
  ellipse(x, y, 44, 26);
  fill(255, 190, 60, 170);
  ellipse(x, y, 24, 14);
  fill(255, 200, 80, 230);
  ellipse(x, y, 12, 9);
  blendMode(BLEND);
}

// the road
function drawPath() {
  fill(105, 78, 62);
  quad(0, H, 200, horizonY, 340, horizonY, 520, H);
}

// grass on the left side of the road
function drawGrassLeft() {
  fill(72, 111, 56);
  triangle(0, horizonY, 200, horizonY, 0, H);
}

// grass on the right side of the road
function drawGrassRight() {
  fill(72, 111, 56);
  quad(340, horizonY, W, horizonY, W, H, 520, H);
}

// a parked car
function drawCar(x, y, w, h) {
  push();
  translate(x, y);
  fill(18, 20, 30);
  rect(0, 0, w, h * 0.6, 4);
  rect(w * 0.18, -h * 0.4, w * 0.6, h * 0.5, 3);
  fill(8, 8, 14);
  ellipse(w * 0.2, h * 0.6, 12, 12);
  ellipse(w * 0.8, h * 0.6, 12, 12);
  pop();
}

// person standing on the road
function drawPerson(x, feetY) {
  push();
  translate(x, feetY);
  fill(30, 18, 22);
  ellipse(0, -95, 15, 17);
  rect(-9, -85, 18, 55, 5);
  rect(-8, -30, 7, 30, 3);
  rect(1, -30, 7, 30, 3);
  pop();
}

// the big foreground tree
function drawTree(x, topY) {
  // trunk
  fill(58, 38, 26);
  rect(x - 35, topY, 70, H - topY);

  // canopy
  fill(26, 46, 40);
  push();
  translate(x - 10, topY - 300);
  rotate(-0.08);
  ellipse(0, 0, 220, 260);
  pop();

  ellipse(x + 70, topY - 190, 190, 220);
  ellipse(x - 80, topY - 150, 160, 190);

  push();
  translate(x + 10, topY - 40);
  rotate(0.05);
  ellipse(0, 0, 210, 160);
  pop();

  ellipse(x - 30, topY - 400, 130, 150);

  // backlit leaf shapes on the side facing the streetlamp
  blendMode(SCREEN);
  fill(230, 160, 80, 90);
  ellipse(x - 55, topY - 210, 130, 150);
  ellipse(x - 20, topY - 90, 110, 120);
  blendMode(BLEND);
}

// warm color tint over the lower half of the scene
function drawColorTint() {
  blendMode(MULTIPLY);
  fill(255, 170, 150, 90);
  rect(0, horizonY - 10, W, H - horizonY + 10);
  blendMode(BLEND);
}
