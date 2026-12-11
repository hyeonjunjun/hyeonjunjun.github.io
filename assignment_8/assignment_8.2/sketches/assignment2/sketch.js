// MOCHI SPROUT - FACE GENERATOR
// CC Lecture / Lab - Assignment 2
//
// Move the mouse near the mouth -> it gets excited
// Click the mouth              -> happy hop
// Click anywhere else          -> new random face
// Space                        -> new random face
// S                            -> save a picture


// random traits (picked when a new face is made)
let bgColor;
let bodyColor;
let shadeColor;
let blushColor;
let leafColor;
let eyeSpacing;
let blushSize;
let twoLeaves;
let freckles;

// other colors
let inkColor = "#3A3346";
let mouthColor = "#7A3B4E";
let tongueColor = "#F48FA5";

// state
let newFace = true;
let happy = false;
let happyTimer = 0;


function setup() {
  let cnv = createCanvas(400, 400);
  cnv.parent("sketch"); // put the canvas inside <div id="sketch"> on the page
  rectMode(CENTER);

  // wait for the play button
  noLoop();
}


function draw() {

  //pick a new random face
  if (newFace == true) {
    let choice = random(1);

    if (choice < 0.25) {
      //matcha
      bgColor = "#F3EEFB";
      bodyColor = "#CDE8B5";
      shadeColor = "#A9D18E";
      blushColor = "#F7A8B8";
      leafColor = "#5E9E4E";
    } else if (choice < 0.5) {
      //taro
      bgColor = "#FFF1DE";
      bodyColor = "#D9C8F2";
      shadeColor = "#B9A2E3";
      blushColor = "#F6A6C1";
      leafColor = "#6DAE5C";
    } else if (choice < 0.75) {
      //peach
      bgColor = "#E2F1F8";
      bodyColor = "#FFD3B6";
      shadeColor = "#F3B08E";
      blushColor = "#FF8FA3";
      leafColor = "#69A95B";
    } else {
      //lemon
      bgColor = "#E8ECFB";
      bodyColor = "#FFEAA0";
      shadeColor = "#F2CF6B";
      blushColor = "#FFA3A3";
      leafColor = "#5FA350";
    }

    eyeSpacing = random(58, 76);
    blushSize = random(24, 36);
    twoLeaves = random(1) < 0.5;
    freckles = random(1) < 0.4;

    newFace = false;
  }

  background(bgColor);
  noStroke();

  //how close is the mouse to the mouth?
  //0 = far away, 1 = right on it
  let distance = dist(mouseX, mouseY, 200, 232);
  let excite = (220 - distance) / 220;
  if (excite < 0) {
    excite = 0;
  }

  //hop up when happy, then settle back down
  let hop = 0;
  if (happy == true) {
    hop = -happyTimer / 4;
  }

  //eyes look toward the mouse
  let lookX = (mouseX - 200) / 50;
  let lookY = (mouseY - 200) / 65;

  let eyeY = 197 + hop;
  let leftEyeX = 200 - eyeSpacing / 2 - excite * 4;
  let rightEyeX = 200 + eyeSpacing / 2 + excite * 4;


  //shadow
  fill(0, 0, 0, 20);
  ellipse(200, 312, 250 + hop * 2, 24);


  //sprout
  stroke(leafColor);
  strokeWeight(4);
  line(200, 112 + hop, 200, 82 + hop);
  noStroke();
  fill(leafColor);
  ellipse(213, 78 + hop, 26, 12);
  if (twoLeaves == true) {
    ellipse(187, 78 + hop, 26, 12);
  }


  //body shade (bottom rim)
  fill(shadeColor);
  ellipse(200, 210 + hop, 262, 206);
  rect(200, 272 + hop, 250, 70, 35);

  //body
  fill(bodyColor);
  ellipse(200, 204 + hop, 254, 198);
  rect(200, 266 + hop, 242, 70, 35);

  //shine
  fill(255, 255, 255, 110);
  ellipse(140, 150 + hop, 44, 20);
  ellipse(166, 134 + hop, 9, 7);


  //arms
  let armLift = excite * 4;
  if (happy == true) {
    armLift = 14;
  }
  fill(shadeColor);
  ellipse(76, 256 - armLift + hop, 26, 32);
  ellipse(324, 256 - armLift + hop, 26, 32);
  fill(bodyColor);
  ellipse(76, 253 - armLift + hop, 24, 30);
  ellipse(324, 253 - armLift + hop, 24, 30);


  //eyes
  if (happy == true) {
    //closed happy eyes
    noFill();
    stroke(inkColor);
    strokeWeight(4.5);
    arc(leftEyeX, eyeY + 4, 20, 18, PI, TWO_PI);
    arc(rightEyeX, eyeY + 4, 20, 18, PI, TWO_PI);
    noStroke();
  } else {
    let eyeW = 20 + excite * 6;
    let eyeH = 26 + excite * 10;

    //eye1
    fill(inkColor);
    ellipse(leftEyeX + lookX, eyeY + lookY, eyeW, eyeH);
    //eye2
    ellipse(rightEyeX + lookX, eyeY + lookY, eyeW, eyeH);

    //light1
    fill(255);
    ellipse(leftEyeX + lookX - 4, eyeY + lookY - 6, 7 + excite * 2, 8 + excite * 3);
    ellipse(leftEyeX + lookX + 4, eyeY + lookY + 6, 3);
    //light2
    ellipse(rightEyeX + lookX - 4, eyeY + lookY - 6, 7 + excite * 2, 8 + excite * 3);
    ellipse(rightEyeX + lookX + 4, eyeY + lookY + 6, 3);

    //eyebrows pop up when excited
    if (excite > 0.55) {
      noFill();
      stroke(inkColor);
      strokeWeight(2.5);
      arc(leftEyeX, eyeY - 28, 16, 8, PI, TWO_PI);
      arc(rightEyeX, eyeY - 28, 16, 8, PI, TWO_PI);
      noStroke();
    }
  }


  //blush
  let blushW = blushSize + excite * 10;
  if (happy == true) {
    blushW = blushW + 8;
  }
  fill(blushColor);
  ellipse(leftEyeX - 30, 225 + hop, blushW, 16);
  ellipse(rightEyeX + 30, 225 + hop, blushW, 16);

  //freckles
  if (freckles == true) {
    fill(shadeColor);
    ellipse(leftEyeX - 36, 211 + hop, 3);
    ellipse(leftEyeX - 28, 208 + hop, 3);
    ellipse(leftEyeX - 21, 212 + hop, 3);
    ellipse(rightEyeX + 21, 212 + hop, 3);
    ellipse(rightEyeX + 28, 208 + hop, 3);
    ellipse(rightEyeX + 36, 211 + hop, 3);
  }


  //mouth
  let mouthY = 229 + hop;

  if (happy == true) {
    //big happy mouth
    fill(mouthColor);
    arc(200, mouthY, 46, 56, 0, PI, CHORD);
    fill(tongueColor);
    ellipse(200, mouthY + 19, 24, 12);

  } else if (excite < 0.2) {
    //calm little "w" mouth
    noFill();
    stroke(inkColor);
    strokeWeight(3);
    arc(195, mouthY + 1, 10, 9, 0, PI);
    arc(205, mouthY + 1, 10, 9, 0, PI);
    noStroke();

  } else {
    //mouth opens as the mouse gets closer
    let mouthW = 14 + excite * 36;
    let mouthH = 10 + excite * 44;
    fill(mouthColor);
    arc(200, mouthY, mouthW, mouthH * 2, 0, PI, CHORD);

    //tongue
    if (excite > 0.45) {
      fill(tongueColor);
      ellipse(200, mouthY + mouthH * 0.68, mouthW * 0.5, mouthH * 0.38);
    }
  }


  //sparkles when happy
  if (happy == true) {
    fill(255);
    ellipse(92, 150 + hop, 10);
    ellipse(308, 150 + hop, 10);
    ellipse(110, 118 + hop, 6);
    ellipse(290, 118 + hop, 6);
    fill(blushColor);
    ellipse(80, 185 + hop, 7);
    ellipse(320, 185 + hop, 7);
  }


  //count down the happy time
  if (happy == true) {
    happyTimer = happyTimer - 1;
    if (happyTimer <= 0) {
      happy = false;
    }
  }
}


function mousePressed() {
  // ignore clicks on the rest of the web page (outside the canvas)
  if (mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height) {
    return;
  }

  let distance = dist(mouseX, mouseY, 200, 232);

  if (distance < 60) {
    //clicked the mouth
    happy = true;
    happyTimer = 60;
  } else {
    //clicked somewhere else
    newFace = true;
  }
}


function keyPressed() {
  if (key == ' ') {
    newFace = true;
    return false; // stop the spacebar from scrolling the page
  }
  if (key == 's' || key == 'S') {
    saveCanvas('mochi-sprout', 'png');
  }
}
