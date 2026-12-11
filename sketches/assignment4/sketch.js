// exquisite corpse
// ryan + lena + anya

let size = 4; // how big one pixel square is
let cols = 100;
let rows = 150;
let grid = []; // every square remembers its color number

// my colors: 0 paper, 1 ink, 2 white, 3 gray, 4 light dots
let colors = ["#f4f0e6", "#1c1a18", "#fffdf6", "#b8af9c", "#e4ddcd"];

let lean = 0;

function setup() {
	let cnv = createCanvas(400, 600);
	cnv.parent("sketch"); // put the canvas inside <div id="sketch"> on the page
	noStroke();

	// wait for the play button
	noLoop();
}

function draw() {
	// goes up every 6 frames, so things move in little jumps like a sprite
	let beat = floor(frameCount / 6);

	// lean toward the mouse, slowly
	let target = map(mouseX, 0, width, -16, 16);
	if (mouseX <= 0 || mouseX >= width) target = 0;
	lean = lerp(lean, target, 0.05);

	let sway = snap(sin(beat / 4) * 6 + lean); // whole plant swaying
	let bob = snap(sin(beat / 2) * 4); // head bobbing up and down
	let potX = 200 + sway;
	let headX = 200 + snap(sway * 1.25);

	clearGrid();
	drawDots();
	drawStalk(200, 500, sway, beat);
	drawPollen(beat);
	drawPot(potX, 300, beat);
	let chin = drawGrin(headX, 118 + bob, howOpen(beat), beat);
	drawString(chin.x, chin.y + 20, potX - 62, 282, beat);
	drawPixels(BOW, chin.x / size - 4, chin.y / size + 2);

	showGrid();
}

//    head: the grin
function howOpen(beat) {
	if (mouseIsPressed) return beat % 2 == 0 ? 0.85 : 0.65; // laughing
	let t = beat % 40;
	if (t >= 30 && t < 34) return t % 2 == 0 ? 0.45 : 0.25; // chuckling occasionally
	return 0.1;
}

function drawGrin(x, y, open, beat) {
	let drop = open * 35;
	let top = curvePoints([-150, -70, -80, 10, 70, 15, 150, -90], x, y);
	let bottom = curvePoints([-150, -70, -90, 70 + drop, 85, 80 + drop, 150, -90], x, y);

	// the white crescent
	let shape = top.concat(bottom.slice().reverse());
	fillShape(shape, 2);

	// where the teeth meet
	let gap = open * 0.3;
	let upper = between(top, bottom, 0.5 - gap);
	let lower = between(top, bottom, 0.5 + gap);

	// gray shading at the bottom of the teeth
	drawLine(between(top, bottom, 0.4 - gap), 3);
	drawLine(between(top, bottom, 0.88), 3);

	// the inside of the mouth
	if (gap > 0.01) fillShape(upper.concat(lower.slice().reverse()), 1);
	drawLine(upper, 1);
	drawLine(lower, 1);

	// tooth lines with a little stitch on each one
	for (let i = 4; i < 36; i += 4) {
		tooth(top[i], upper[i]);
		tooth(lower[i], bottom[i]);
	}

	// thick outline
	drawLine(shape, 1, 2);
	drawLine([shape[shape.length - 1], shape[0]], 1, 2);

	// checkered shadow under the chin
	for (let i = 12; i < 29; i++) {
		let gx = floor(bottom[i].x / size);
		let gy = floor(bottom[i].y / size);
		for (let k = gx; k < floor(bottom[i + 1].x / size); k++) {
			if ((k + gy) % 2 == 0) setPixel(k, gy + 2, 1);
			if (k % 4 == 0) setPixel(k, gy + 3, 1);
		}
	}

	return bottom[20]; // the middle of the chin
}

function tooth(a, b) {
	drawLine([a, b], 1);
	let gx = floor((a.x + b.x) / 2 / size);
	let gy = floor((a.y + b.y) / 2 / size);
	setPixel(gx - 1, gy, 1);
	setPixel(gx + 1, gy, 1);
}

// the string from the bow down to the hand
function drawString(x1, y1, x2, y2, beat) {
	for (let strand = 0; strand < 2; strand++) {
		let points = [];
		for (let i = 0; i <= 24; i++) {
			let t = i / 24;
			let wave = round(sin(t * TWO_PI + beat * 0.5) * 1.2 * sin(t * PI)) * size;
			let twist = cos(i * 1.2 + strand * PI) * 4;
			points.push({
				x: lerp(x1, x2, t) + wave + twist,
				y: lerp(y1, y2, t)
			});
		}
		drawLine(points, 1);
	}
}

//    torso
function drawPot(x, y, beat) {
	let pot = curvePoints([-90, -82, -130, 130, 140, 135, 80, -78], x, y);
	let rim = curvePoints([-90, -82, -55, -72, -10, -70, 25, -86], x, y);

	fillShape(pot, 0);
	drawLine(pot, 1);
	drawLine(rim, 1);

	drawHand(x, y + 10, beat);

	// the vine from the stalk keeps climbing up the outside of the pot
	let vine = [];
	for (let i = 18; i >= 5; i--) {
		let wiggle = round(sin(i * 1.2 + beat * 0.8)) * size;
		vine.push({
			x: pot[i].x - 6 + wiggle,
			y: pot[i].y
		});
	}
	drawLine(vine, 1);
	leaf(vine[4].x, vine[4].y, -1.9 + flutter(beat, 1), 30, 3);
	leaf(vine[9].x, vine[9].y, -1.2 + flutter(beat, 3), 26, 3);
}

function drawHand(x, y, beat) {
	// one finger pokes out at a time
	let tap = [0, 0, 0, 0];
	tap[floor(beat / (mouseIsPressed ? 1 : 2)) % 4] = -8;

	let palm = curvePoints([-62 + tap[0], -30, -32, -40, 24, -42, 44, -18], x, y)
		.concat(curvePoints([44, -18, 60, 6, 42, 37, 2, 37], x, y))
		.concat(curvePoints([2, 37, -32, 37, -56, 32, -64 + tap[3], 24], x, y));
	let fingers = [
		[-34, 15],
		[-67 + tap[2], 7],
		[-35, -2],
		[-67 + tap[1], -11],
		[-35, -21],
		[-62 + tap[0], -30],
	];
	for (let f of fingers) palm.push({
		x: x + f[0],
		y: y + f[1]
	});

	fillShape(palm, 0);
	drawLine(palm.concat([palm[0]]), 1);
}

//    lower body

function drawStalk(x, y, sway, beat) {
	let left = curvePoints([sway - 5, -125, sway * 0.7 - 5, -50, -5, 10, -5, 65], x, y);
	let right = curvePoints([sway + 5, -125, sway * 0.7 + 5, -50, 5, 10, 5, 65], x, y);
	fillShape(left.concat(right.slice().reverse()), 3);
	drawLine(left, 1);
	drawLine(right, 1);

	// a vine winding around it
	let vine = [];
	for (let i = 0; i < left.length; i++) {
		let wiggle = round(sin(i * 0.9 + beat * 0.8) * 2) * size;
		vine.push({
			x: left[i].x + 5 + wiggle,
			y: left[i].y
		});
	}
	drawLine(vine, 1);

	// hand-shaped leaves
	leaf(left[14].x, left[14].y, -1.25 + flutter(beat, 0), 50, 5);
	leaf(right[13].x, right[13].y, 1.2 + flutter(beat, 2), 46, 4);
	leaf(left[25].x, left[25].y, -1.35 + flutter(beat, 4), 44, 4);
	leaf(right[24].x, right[24].y, 1.3 + flutter(beat, 6), 52, 5);

	// roots spreading out at the bottom
	randomSeed(11); // same roots every frame
	for (let angle of [PI + 0.1, PI - 0.3, -0.1, 0.3, HALF_PI + 0.4]) {
		root(x, y + 65, angle, 55, 2);
	}
}

function flutter(beat, offset) {
	return (beat + offset) % 8 < 4 ? 0.08 : -0.08;
}

// a leaf is just a short stem with a few finger lines fanning out
function leaf(x, y, angle, len, fingers) {
	let bx = x + sin(angle) * len * 0.4;
	let by = y - cos(angle) * len * 0.4;
	drawLine([{
		x: x,
		y: y
	}, {
		x: bx,
		y: by
	}], 1);
	for (let k = 0; k < fingers; k++) {
		let a = angle + map(k, 0, fingers - 1, -0.8, 0.8);
		let L = k == floor(fingers / 2) ? len * 0.7 : len * 0.55; // middle finger is longest
		drawLine([{
			x: bx,
			y: by
		}, {
			x: bx + sin(a) * L,
			y: by - cos(a) * L
		}], 1);
	}
	drawPixels(["11", "13"], bx / size, by / size);
}

// each root splits into two smaller roots
function root(x, y, angle, len, splits) {
	let x2 = x + cos(angle) * len;
	let y2 = y + sin(angle) * len * 0.55;
	drawLine([{
		x: x,
		y: y
	}, {
		x: (x + x2) / 2 + random(-8, 8),
		y: (y + y2) / 2
	}, {
		x: x2,
		y: y2
	}], 1);
	if (splits > 0) {
		root(x2, y2, angle + random(0.2, 0.6), len * 0.6, splits - 1);
		root(x2, y2, angle - random(0.2, 0.6), len * 0.6, splits - 1);
	}
}

// little bits of pollen floating up and fading
function drawPollen(beat) {
	for (let i = 0; i < 6; i++) {
		let age = (beat + i * 7) % 30;
		let gx = 39 + ((i * 37) % 22) + round(sin(age * 0.5 + i));
		setPixel(gx, 118 - age, age < 20 ? 1 : 3);
	}
}

// faint dots in the background, like graph paper
function drawDots() {
	for (let gy = 5; gy < rows; gy += 10) {
		for (let gx = 5; gx < cols; gx += 10) setPixel(gx, gy, 4);
	}
}

//    tiny drawings (1 ink, 2 white, 3 gray, . empty)
let BOW = ["111...111", "1221.1221", "122111221", "1221.1221", "111...111"];
let SPARKLE_SMALL = [".1.", "111", ".1."];
let SPARKLE_BIG = ["..1..", "..1..", "11.11", "..1..", "..1.."];

//    pixel tools

function clearGrid() {
	for (let i = 0; i < cols * rows; i++) grid[i] = 0;
}

function setPixel(gx, gy, c) {
	gx = floor(gx);
	gy = floor(gy);
	if (gx >= 0 && gx < cols && gy >= 0 && gy < rows) grid[gy * cols + gx] = c;
}

// connects points with lines made of squares
// (thick = 2 draws a 2x2 brush instead of 1 square)
function drawLine(points, c, thick = 1) {
	for (let i = 0; i < points.length - 1; i++) {
		let x0 = floor(points[i].x / size),
			y0 = floor(points[i].y / size);
		let x1 = floor(points[i + 1].x / size),
			y1 = floor(points[i + 1].y / size);
		let steps = max(abs(x1 - x0), abs(y1 - y0), 1);
		for (let s = 0; s <= steps; s++) {
			let gx = round(lerp(x0, x1, s / steps));
			let gy = round(lerp(y0, y1, s / steps));
			setPixel(gx, gy, c);
			if (thick == 2) {
				setPixel(gx + 1, gy, c);
				setPixel(gx, gy + 1, c);
				setPixel(gx + 1, gy + 1, c);
			}
		}
	}
}

// fills a closed shape row by row: find where each row crosses the edges, fill between
function fillShape(points, c) {
	let ys = points.map((p) => p.y / size);
	for (let gy = floor(min(ys)); gy <= ceil(max(ys)); gy++) {
		let row = gy + 0.5;
		let hits = [];
		for (let i = 0; i < points.length; i++) {
			let a = points[i],
				b = points[(i + 1) % points.length];
			let ay = a.y / size,
				by = b.y / size;
			if ((ay <= row && by > row) || (by <= row && ay > row)) {
				hits.push(a.x / size + ((row - ay) / (by - ay)) * (b.x - a.x) / size);
			}
		}
		hits.sort((m, n) => m - n);
		for (let k = 0; k + 1 < hits.length; k += 2) {
			for (let gx = round(hits[k]); gx < round(hits[k + 1]); gx++) setPixel(gx, gy, c);
		}
	}
}

function drawPixels(art, gx, gy) {
	for (let r = 0; r < art.length; r++) {
		for (let k = 0; k < art[r].length; k++) {
			if (art[r][k] != ".") setPixel(gx + k, gy + r, int(art[r][k]));
		}
	}
}

// paint every square that isn't plain paper
function showGrid() {
	background(colors[0]);
	for (let i = 0; i < grid.length; i++) {
		if (grid[i] != 0) {
			fill(colors[grid[i]]);
			rect((i % cols) * size, floor(i / cols) * size, size, size);
		}
	}
}

//    helpers

// round to whole squares, so movement snaps to the grid
function snap(v) {
	return round(v / size) * size;
}

// turns bezier numbers into 40 points, moved to (x, y)
function curvePoints(b, x, y) {
	let points = [];
	for (let i = 0; i <= 40; i++) {
		let t = i / 40;
		points.push({
			x: x + bezierPoint(b[0], b[2], b[4], b[6], t),
			y: y + bezierPoint(b[1], b[3], b[5], b[7], t),
		});
	}
	return points;
}

// a new curve partway between two curves (0 = first, 1 = second)
function between(a, b, t) {
	return a.map((p, i) => ({
		x: lerp(p.x, b[i].x, t),
		y: lerp(p.y, b[i].y, t)
	}));
}
