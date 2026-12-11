function setup() {
	let cnv = createCanvas(600, 600)
	cnv.parent("sketch") // put the canvas inside <div id="sketch"> on the page

	// wait for the play button
	noLoop()
}

function draw() {
	background(100)

	let spacing = 50 // size of each grid square
	let size = 45    // size of each moon

	// nested for loop: rows going down, columns going across
	// 600 / 50 = 12 rows and 12 columns
	for (let row = 0; row < 12; row++) {
		for (let col = 0; col < 12; col++) {

			// center of this square
			let x = col * spacing + 25
			let y = row * spacing + 25

			// distance from this moon to the middle of the canvas
			let d = dist(x, y, 300, 300)

			// moons near the middle start earlier,
			// so the animation ripples outward
			let offset = 60 - d / 7

			// timer: counts 0 to 119, then starts over
			let t = (frameCount + offset) % 120

			push()
			noStroke()

			// step 1: white circle
			fill('white')
			circle(x, y, size)

			// step 2: black right half
			fill('green')
			arc(x, y, size, size, -HALF_PI, HALF_PI)

			// step 3: middle ellipse changes color and width over time
			let w
			if (t < 30) {
				fill('white')
				w = size * (30 - t) / 30 // white shrinks
			} else if (t < 60) {
				fill('black')
				w = size * (t - 30) / 30 // black grows
			} else if (t < 90) {
				fill('black')
				w = size * (90 - t) / 30 // black shrinks
			} else {
				fill('white')
				w = size * (t - 90) / 30 // white grows
			}
			ellipse(x, y, w, size)

			pop()
		}
	}
}

// press 's' to save a 5 second gif
function keyPressed() {
	if (key === 's') {
		saveGif('opticalillusion', 5)
	}
}
