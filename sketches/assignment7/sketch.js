// Assignment 7: Tuning
// the game uses soundtracks i grew up with, in chronological order of how i played the games.
// line up the shapes, listen for when it clicks.
// upload 4 mp3s + 4 pngs (transparent background) in the Files tab,
// named like the songs + pictures lists below

// GLOBALS

// one song per room, in the order i found them.
// file = what you uploaded, title = what shows up when it clicks
let songs = [{
		file: "Wii Play - Fishing Theme.mp3",
		title: "Fishing — Wii Play"
	},
	{
		file: "Pokemon Diamond Pearl Platinum OST - Lake.mp3",
		title: "Lake Theme — Pokémon Diamond"
	},
	{
		file: "Comet Observatory 2.mp3",
		title: "Comet Observatory 2 — Super Mario Galaxy"
	},
	{
		file: "The Legend of Zelda Breath of the Wild - Main Theme (fixed audio) - avrilfan2213.mp3",
		title: "Main Theme — Breath of the Wild"
	}
]
let tracks = [] // the audio players, one per song

// one picture per room, same order. shows as a shadow until it clicks
let pictureFiles = ["img1.png", "img2.png", "img3.png", "img4.png"]
let folder = "sketches/assignment7/" // where the pngs + mp3s are, from project7.html
let pictures = [] // { img: the real png, shadow: a dark copy }
let BOX = 160 // biggest the picture can be on the wall

let scene = "start" // "start", "beginning", "middle", "end"
let listener
let rooms = []
let roomIndex = 0 // which room we're in

let dialogue = ""
let dialogueTimer = 0
let dialogueChars = 0 // how many letters are showing (typewriter)

let dust = [] // little specks floating around
let fade = 0 // black fade between rooms
let endTimer = 0 // counts up once the last room is solved

let stuckTimer = 0 // frames spent in the current room
let hintIndex = 0
let hints = [{
		at: 600,
		line: "keep shifting the pieces if it sounds wrong"
	},
	{
		at: 1200,
		line: "keep moving, you're getting closer"
	},
	{
		at: 1800,
		line: "enjoy the song when you get it to click"
	}
]

// SHAPES
// "#" = filled, "." = empty

// the cat grows up a little every room
let KITTEN = [
	"#...#..",
	"#####..",
	"#.#.#..",
	"#####.#",
	".###..#",
	".#.#..."
]

let YOUNG_CAT = [
	"#.....#..",
	"##...##..",
	"#######..",
	"##.#.##..",
	"#######.#",
	".#####..#",
	".#######.",
	".#.#.#.#."
]

let GROWN_CAT = [
	"#.....#...",
	"##...##...",
	"#######...",
	"##.#.##...",
	"#######..#",
	"########.#",
	"#########.",
	"#########.",
	".#.#..#.#."
]

// one sprite + pixel size per room
let catStages = [KITTEN, YOUNG_CAT, GROWN_CAT, GROWN_CAT]
let catSizes = [4, 4, 4, 5]

// SETUP
async function setup() {
	let cnv = createCanvas(600, 400)
	cnv.parent("sketch") // put the canvas inside <div id="sketch"> on the page
	textFont("monospace")
	noStroke()

	// load each png, and make a dark copy of it once (for the shadow)
	for (let file of pictureFiles) {
		let img = await loadImage(folder + file)
		let shadow = createGraphics(img.width, img.height)
		shadow.tint(15, 18, 28)
		shadow.image(img, 0, 0)
		pictures.push({
			img: img,
			shadow: shadow
		})
	}

	// one audio player per song (streams, so no waiting)
	for (let s of songs) {
		let t = createAudio(folder + s.file)
		t.volume(0)
		tracks.push(t)
	}

	// dust specks
	for (let i = 0; i < 40; i++) {
		dust.push({
			x: random(width),
			y: random(height),
			size: random(1, 3),
			speed: random(0.1, 0.4)
		})
	}

	resetGame()
	scene = "start"
	fade = 0 // show the title screen right away, so it isn't black before play

	// wait for the play button
	noLoop()
}

// everything back to the first room
function resetGame() {
	listener = new Listener(40, 345)
	roomIndex = 0
	stuckTimer = 0
	hintIndex = 0
	endTimer = 0
	fade = 255
	buildRooms()
}

// name, picture, how far each strip slides (x), (y), where it lines up (x, y),
// what you read when you walk in, what you read when it clicks
function buildRooms() {
	rooms = [
		new Room("the pond", pictures[0], [0, 0.8, -0.6], [], 420, 0,
			"my first console. i'd sit at the fishing game forever. not even for the fish. (← →)",
			"spent hours with my brother trying to catch this fish :D"),

		new Room("the lake", pictures[1], [0.5, -0.7, 0, 1.0], [], 180, 0,
			"a handheld, way past bedtime. i'd stop at the lake just to listen.",
			"i still listen to this song to study"),

		new Room("the observatory", pictures[2], [0.6, 0, -0.8, 0.4], [1.5, -2, 0, 2.5], 470, 330,
			"night sky, floating between planets. this one always felt huge. (↑ ↓)",
			"probably one of my best childhood memories was playing this with my brother"),

		new Room("on repeat", pictures[3], [-0.5, 0.9, 0, -1.1, 0.6], [2, -1.5, 0, 1, -2.5], 260, 360,
			"from Breath of the Wild, I played this game and song over and over again",
			"")
	]
}

// DRAW
function draw() {
	switch (scene) {
		case "start":
			drawStart()
			break
		case "beginning":
			playRoom()
			break
		case "middle":
			playRoom()
			break
		case "end":
			playRoom()
			if (rooms[3].solved) {
				drawEnding()
			}
			break
	}

	drawFade()
}

// EVENT

function mousePressed() {
	// ignore clicks while the pictures are still loading
	if (rooms.length == 0) {
		return
	}

	// ignore clicks on the rest of the web page (outside the canvas)
	if (mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height) {
		return
	}

	// first click starts the game (browsers only allow sound after a click)
	if (scene == "start") {
		scene = "beginning"
		fade = 255
		startTrack(0)
		say(rooms[0].intro)
		return
	}

	// play again, once the ending has shown
	if (scene == "end" && endTimer > 300) {
		if (mouseX > 240 && mouseX < 360 && mouseY > 300 && mouseY < 330) {
			resetGame()
			scene = "beginning"
			startTrack(0)
			say(rooms[0].intro)
		}
	}
}

// stop the arrow keys from scrolling the page while you play
function keyPressed() {
	if (key == "ArrowLeft" || key == "ArrowRight" || key == "ArrowUp" || key == "ArrowDown") {
		return false
	}
}

// CUSTOM

function drawStart() {
	background(18, 20, 30)
	drawDust()
	drawSoundRings(0.4)

	fill(235, 220, 200)
	textAlign(CENTER)
	textSize(26)
	text("tuning", width / 2, 175)
	fill(170)
	textSize(11)
	text("the soundtracks i grew up on", width / 2, 200)
	text("sound on  ·  arrow keys to move  ·  click to start", width / 2, 330)
}

// one room: move, listen, line it up
function playRoom() {
	let room = rooms[roomIndex]

	drawRoom(room)
	listener.move()

	// can only walk out once the room is solved
	let rightLimit = width - 20
	if (room.solved) {
		rightLimit = width + 10
	}
	listener.x = constrain(listener.x, 15, rightLimit)
	listener.y = constrain(listener.y, 315, 385)

	// stand still at the right spot = it clicks
	if (!room.solved && room.distanceFromSpot() < 6 && listener.stillFrames > 45) {
		room.solved = true
		if (room.solvedLine != "") {
			say(room.solvedLine)
		}
	}

	room.draw()
	drawDust()
	listener.draw()
	playMusic()
	checkHints(room)

	// once it clicks, show what's playing
	if (room.solved) {
		fill(20, 25, 35, 200)
		textAlign(CENTER)
		textSize(10)
		text("now playing  ·  " + songs[roomIndex].title, width / 2, 22)
	}

	// a door opens on the right
	if (room.solved && roomIndex < rooms.length - 1) {
		let glow = 60 + sin(frameCount * 0.05) * 40
		fill(255, 230, 180, glow)
		rect(width - 12, 290, 12, 110)
		fill(255, 240, 210, glow + 80)
		textAlign(RIGHT)
		textSize(12)
		text("→", width - 18, 350)

		if (listener.x > width) {
			nextRoom()
		}
	}

	// controls, only in the first room
	if (roomIndex == 0 && !room.solved) {
		fill(230, 230, 220, 180)
		textAlign(CENTER)
		textSize(10)
		text("← → to move", width / 2, 395)
	}

	drawDialogue()
}

// next room, next song
function nextRoom() {
	roomIndex++
	listener.x = 20
	stuckTimer = 0
	hintIndex = 0
	fade = 255
	startTrack(roomIndex)
	say(rooms[roomIndex].intro)

	switch (roomIndex) {
		case 1:
			scene = "middle"
			break
		case 3:
			scene = "end"
			break
	}
}

// stop every song, then loop this room's song
function startTrack(i) {
	for (let t of tracks) {
		t.stop()
	}
	tracks[i].volume(0.1)
	tracks[i].loop()
}

// out of line = quiet + dragging. lined up = loud + normal speed
function playMusic() {
	let room = rooms[roomIndex]
	let track = tracks[roomIndex]

	if (room.solved) {
		track.volume(0.9)
		track.speed(1)
		return
	}

	// 0 = far away, 1 = right on it
	let closeness = constrain(1 - room.distanceFromSpot() / 300, 0, 1)
	track.volume(0.1 + 0.6 * closeness)

	// changing speed every frame sounds glitchy, so only every 10 frames
	if (frameCount % 10 == 0) {
		track.speed(0.6 + 0.4 * closeness)
	}
}

// background scene, sound rings, room name, songs found
function drawRoom(room) {
	drawScene()
	drawSoundRings(solvedCount() / rooms.length)

	// room name
	fill(20, 25, 35, 160)
	textAlign(LEFT)
	textSize(10)
	text(room.name, 15, 22)

	// one dot per song found
	for (let i = 0; i < rooms.length; i++) {
		if (rooms[i].solved) {
			fill(255, 190, 120)
		} else {
			fill(0, 0, 0, 40)
		}
		circle(width - 60 + i * 12, 18, 6)
	}
}

// a little scene for each game. all simple shapes
function drawScene() {
	switch (roomIndex) {
		case 0:
			drawPond()
			break
		case 1:
			drawLake()
			break
		case 2:
			drawSpace()
			break
		case 3:
			drawField()
			break
	}
}

// soft daytime pond, ripples drifting across
function drawPond() {
	background(150, 195, 205)
	fill(70, 130, 150)
	rect(0, 235, width, 45)
	for (let i = 0; i < 6; i++) {
		let x = (i * 110 + frameCount * 0.3) % width
		fill(255, 255, 255, 90)
		rect(x, 245 + (i % 3) * 10, 30, 2)
	}

	// grass + reeds
	fill(55, 95, 60)
	rect(0, 280, width, 120)
	fill(40, 80, 45)
	for (let i = 0; i < 8; i++) {
		rect(20 + i * 75, 268, 3, 14)
	}
}

// dusk, a cold lake, pines on the far side
function drawLake() {
	background(95, 95, 145)
	fill(235, 230, 210)
	circle(480, 60, 40)

	fill(45, 55, 75)
	for (let i = 0; i < 12; i++) {
		triangle(i * 55, 240, i * 55 + 20, 190 + (i % 3) * 12, i * 55 + 40, 240)
	}

	// lake + the moon's reflection
	fill(60, 70, 110)
	rect(0, 240, width, 40)
	fill(235, 230, 210, 90)
	for (let i = 0; i < 3; i++) {
		rect(470 + sin(frameCount * 0.03 + i) * 4, 248 + i * 9, 20, 2)
	}

	fill(38, 45, 58)
	rect(0, 280, width, 120)
}

// night sky, twinkling stars, a big soft planet behind the shadow
function drawSpace() {
	background(55, 45, 100)

	// stars
	for (let i = 0; i < 40; i++) {
		let twinkle = 120 + sin(frameCount * 0.05 + i) * 100
		fill(255, 250, 220, twinkle)
		rect((i * 97) % width, (i * 53) % 260, 2, 2)
	}

	// big pale planet so the shadow shows up
	fill(190, 180, 230)
	circle(300, 140, 230)
	fill(170, 160, 215)
	circle(270, 120, 60)

	// little planet you're standing on
	fill(70, 60, 120)
	rect(0, 280, width, 120)
	fill(90, 80, 145)
	ellipse(300, 285, 700, 40)
}

// open field, far mountains, grass moving in the wind
function drawField() {
	background(175, 195, 205)

	fill(130, 150, 165)
	triangle(40, 230, 140, 150, 240, 230)
	triangle(380, 230, 470, 165, 580, 230)

	fill(95, 130, 110)
	ellipse(150, 285, 420, 100)
	ellipse(470, 290, 400, 90)

	fill(75, 115, 75)
	rect(0, 280, width, 120)
	fill(60, 100, 60)
	for (let i = 0; i < 40; i++) {
		let sway = sin(frameCount * 0.03 + i) * 2
		rect(i * 15 + 7 + sway, 288 + (i % 5) * 20, 2, 8)
	}
}

// rings moving out from the middle of the wall, like sound.
// stronger = more songs found
function drawSoundRings(strength) {
	noFill()
	strokeWeight(1)
	for (let i = 0; i < 4; i++) {
		let r = (frameCount * 0.6 + i * 80) % 320
		stroke(255, 240, 210, (1 - r / 320) * 60 * (0.3 + strength))
		circle(300, 140, r)
	}
	noStroke()
}

// specks drifting up
function drawDust() {
	for (let d of dust) {
		d.y -= d.speed
		d.x += sin((frameCount + d.y) * 0.01) * 0.2
		if (d.y < 0) {
			d.y = height
			d.x = random(width)
		}
		fill(255, 245, 225, 70)
		rect(d.x, d.y, d.size, d.size)
	}
}

// black fade that slowly lifts when you enter a room
function drawFade() {
	if (fade > 0) {
		fill(0, fade)
		rect(0, 0, width, height)
		fade -= 3
	}
}

// last line, then play again
function drawEnding() {
	endTimer++
	let fadeIn = min(255, endTimer * 3)

	textAlign(CENTER)
	textSize(14)
	fill(0, fadeIn * 0.6)
	text("ok. this is where it started.", width / 2 + 1, 246) // shadow so it reads on any background
	fill(255, 245, 230, fadeIn)
	text("ok. this is where it started.", width / 2, 245)

	if (endTimer > 300) {
		drawPlayAgain()
	}
}

function drawPlayAgain() {
	let glow = 150 + sin(frameCount * 0.05) * 80
	fill(0, 0, 0, 120)
	stroke(255, 230, 190, glow)
	strokeWeight(1)
	rect(240, 300, 120, 30)
	noStroke()
	fill(255, 230, 190, glow)
	textAlign(CENTER)
	textSize(12)
	text("play again", 300, 319)
}

function solvedCount() {
	let count = 0
	for (let room of rooms) {
		if (room.solved) {
			count++
		}
	}
	return count
}

// clues get clearer the longer you're stuck
function checkHints(room) {
	if (room.solved) {
		return
	}
	stuckTimer++
	if (hintIndex < hints.length && stuckTimer > hints[hintIndex].at) {
		say(hints[hintIndex].line)
		hintIndex++
	}
}

function say(line) {
	dialogue = line
	dialogueTimer = 300
	dialogueChars = 0
}

// text types itself out, then fades away
function drawDialogue() {
	if (dialogueTimer > 0) {
		dialogueChars += 0.6
		let shown = dialogue.substring(0, floor(dialogueChars))
		let textAlpha = min(255, dialogueTimer * 4)

		textAlign(CENTER)
		textSize(12)
		fill(0, textAlpha * 0.6)
		text(shown, width / 2 + 1, 256) // shadow so it reads on any background
		fill(255, 245, 230, textAlpha)
		text(shown, width / 2, 255)
		dialogueTimer--
	}
}

// draw a pixel shape from an array of strings
function drawPixels(rows, x, y, size) {
	for (let r = 0; r < rows.length; r++) {
		for (let c = 0; c < rows[r].length; c++) {
			if (rows[r][c] == "#") {
				rect(x + c * size, y + r * size, size, size)
			}
		}
	}
}

// CLASSES

class Listener {
	constructor(x, y) {
		this.x = x
		this.y = y
		this.speed = 1.6
		this.moving = false
		this.stillFrames = 0
	}

	move() {
		this.moving = false
		if (keyIsDown(LEFT_ARROW)) {
			this.x -= this.speed
			this.moving = true
		}
		if (keyIsDown(RIGHT_ARROW)) {
			this.x += this.speed
			this.moving = true
		}
		if (keyIsDown(UP_ARROW)) {
			this.y -= this.speed
			this.moving = true
		}
		if (keyIsDown(DOWN_ARROW)) {
			this.y += this.speed
			this.moving = true
		}

		// count how long we've been still
		if (this.moving) {
			this.stillFrames = 0
		} else {
			this.stillFrames++
		}
	}

	draw() {
		// shadow under your feet
		fill(0, 90)
		ellipse(this.x, this.y + 1, 22, 6)

		// little bob while moving
		let bob = 0
		if (this.moving) {
			bob = sin(frameCount * 0.3) * 1.5
		}

		// pick this room's cat, keep its feet on the ground
		let sprite = catStages[roomIndex]
		let size = catSizes[roomIndex]
		let w = sprite[0].length * size
		let h = sprite.length * size

		// dark copy behind so you show up on light ground too
		fill(20, 20, 30)
		drawPixels(sprite, this.x - w / 2 + 2, this.y - h + 2 + bob, size)
		fill(240, 235, 225)
		drawPixels(sprite, this.x - w / 2, this.y - h + bob, size)
	}
}

// one horizontal strip of the picture. slides depending on where you stand
class Fragment {
	constructor(index, count, depthX, depthY) {
		this.index = index // which strip, from the top
		this.count = count // how many strips in total
		this.depthX = depthX // 0 = doesn't move
		this.depthY = depthY
	}

	// pic = the png or its shadow. x, y, w, h = where the whole picture would sit
	draw(pic, x, y, w, h, dx, dy) {
		// shimmers while you move
		let jitter = 0
		if (listener.moving) {
			jitter = random(-1.5, 1.5)
		}

		// part of the screen this strip goes to
		let stripX = x + dx * this.depthX + jitter
		let stripY = y + this.index * h / this.count + dy * this.depthY
		let stripH = h / this.count

		// part of the png this strip comes from
		let sourceY = this.index * pic.height / this.count
		let sourceH = pic.height / this.count

		image(pic, stripX, stripY, w, stripH, 0, sourceY, pic.width, sourceH)
	}
}

class Room {
	constructor(name, picture, depthX, depthY, solveX, solveY, intro, solvedLine) {
		this.name = name
		this.picture = picture
		this.solveX = solveX
		this.solveY = solveY
		this.useY = depthY.length > 0 // does up/down matter here?
		this.intro = intro
		this.solvedLine = solvedLine
		this.solved = false

		// cut the picture into strips, one per depth
		this.fragments = []
		let count = depthX.length
		for (let i = 0; i < count; i++) {
			let dy = 0
			if (this.useY) {
				dy = depthY[i]
			}
			this.fragments.push(new Fragment(i, count, depthX[i], dy))
		}
	}

	// how far you are from the right spot
	distanceFromSpot() {
		let dx = listener.x - this.solveX
		let dy = 0
		if (this.useY) {
			dy = listener.y - this.solveY
		}
		return sqrt(dx * dx + dy * dy)
	}

	draw() {
		// fit the picture inside BOX, keep its shape, center it on the wall
		let img = this.picture.img
		let fit = min(BOX / img.width, BOX / img.height)
		let w = img.width * fit
		let h = img.height * fit
		let x = 300 - w / 2
		let y = 140 - h / 2

		if (this.solved) {
			// glow behind it, then the real picture
			for (let r = 240; r > 0; r -= 30) {
				fill(255, 230, 180, 14)
				circle(300, 140, r)
			}
			image(img, x, y, w, h)
		} else {
			// shadow strips, out of line
			let dx = listener.x - this.solveX
			let dy = listener.y - this.solveY
			for (let f of this.fragments) {
				f.draw(this.picture.shadow, x, y, w, h, dx, dy)
			}
		}
	}
}
