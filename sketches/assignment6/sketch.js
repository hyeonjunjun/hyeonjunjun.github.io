// GLOBALS

// DATA
let titles = [
  "3号線", "autosave - slowed", "TELL ME - REMIX", "Open Your Eyes",
  "Killer Instinct", "DRUGS&U", "TURN OFF THE LIGHTS", "LIKE THIS",
  "Early Odyssey", "You Are In My System", "U&I", "The Way",
  "ISOLATION", "Nutshell", "Calypso", "Leto", "autosave", "Automatic",
  "A Drift Of Things", "Air", "Mabe", "Amour", "Morse Code Love Song",
  "panorama", "do flowers bloom where you walk?", "eternity of the sea",
  "音の記憶 _ memories of sound", "Those Vows Under The Moonlight", "Diversions", "Millésime",
  "La vie", "Day Trip", "Under Water", "Lost In You", "hold me in your arms",
  "Out of the Past", "Mad One", "Starlight - Skrillex & ring noord Remix", "Cerulean Blue",
  "The Legend of Ashitaka - from 'Princess Mononoke'", "The Path of the Wind - from 'My Neighbor Totoro'", "CAT EYES", "Doctor Jeep - Mecha VS. RATATA (Skrillex Edit)",
  "XTRA LOOP", "Long Goodbye", "Groove Constructor", "Bittersweet", "Good Girl", "Lioness",
  "Yosemite", "Rumble", "I'm Not Alone - 2019 Edit",
  "what u need", "TASTE!", "MTV", "TRIGGA FINGA", "lost without you", "she was the sea",
  "Blu", "LB4LB", "THUMP", "Teach You Desire", "CHERRY BLAST", "Migraine",
  "ANGEL IN THE DARK", "Talk To Me", "DRESS", "Thistle", "TRANSMIT", "EFFLUVE MEMORIA",
  "Horizon", "Not a Dream", "Flow State", "Virtual Moon", "calm life", "Lightspace, Pt. 1"
]

let artists = [
  "RYUSENKEI", "sloomire", "MADEN LANE, Max Laxon", "CLOSE YOUR EYES",
  "Arcando, IRAH", "XKYLAR, DBBD", "Dog Blood, Skrillex, Boys Noize", "Atura",
  "Ced Healing", "Kerri Chandler", "Jersey", "Ariana Grande, Mac Miller",
  "PIG1987", "Alice In Chains", "Bowser", "Elijah Fox", "sloomire", "Hikaru Utada",
  "Marco Bernardis", "BICEP, SOARR", "Fred again.., LATIN MAFIA, Mabe Fratti", "angelrot",
  "Elijah Fox", "aqualina", "Elysia", "Elysia",
  "unknown", "Aosaki", "gabriel", "St-Amour, Thomas Asselman",
  "St-Amour, Gaston", "Rui Fujishiro", "pedram, Steven Jenny", "Ubo", "Blood Nose",
  "loopgarden", "Marco Bernardis", "Danny L Harle, PinkPantheress", "Elijah Fox",
  "Joe Hisaishi", "Joe Hisaishi", "Kinna Mone, xilix", "unknown",
  "future.666, BCCO", "MPH, Nathan Nicholson", "BAUGRUPPE90", "Shift K3Y, Drinks On Me",
  "Cloonee, Prospa, Tristan Henry", "Swedish House Mafia",
  "KETTAMA, Interplanetary Criminal", "Skrillex, Fred again.., Flowdan", "Calvin Harris",
  "Lizdek", "BLVZE", "Nitepunk", "Zoey808", "LÖVI", "横山起朗",
  "Ryuichi Sakamoto", "ero808", "Lizdek", "IDEMI", "The Missing Peace", "Cold Weather Venture",
  "REMNANT.exe", "MARAH", "hanuel, JEY", "Skrillex, Randomer, Blawan", "Deadcrow", "Souvené",
  "Ski Day", "demassacre", "Sleepless", "Nitsua", "Float 11", "Nitsua"
]

// song length in seconds (5:10 = 310)
let durations = [
  310, 205, 265, 179, 192, 127, 233, 204, 383, 469, 153, 227, 154,
  259, 232, 165, 183, 329, 164, 263, 294, 180, 216, 130, 154, 163,
  205, 210, 127, 173, 179, 137, 132, 205, 80, 261, 142, 176, 68,
  118, 58, 149, 197, 303, 214, 270, 165, 181, 173, 266, 147, 201,
  185, 185, 209, 159, 252, 191, 320, 189, 125, 210, 156, 154,
  192, 207, 194, 235, 179, 268, 159, 331, 152, 228, 199, 258
]

// 0 = newest day, 6 = oldest day
let daysAgo = [
  0, 0, 0, 0, 0, 0, 0,
  1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
  2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2,
  3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3,
  4, 4, 4, 4, 4, 4, 4, 4, 4, 4,
  5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5,
  6, 6, 6, 6, 6, 6, 6, 6, 6
]

// tempo + key (0 = no data)
let bpms = [
  98, 168, 112, 120, 175, 130, 128, 142, 143, 122, 140, 165, 181,
  134, 137, 71, 126, 95, 67, 128, 132, 129, 100, 95, 112, 60,
  0, 90, 115, 119, 118, 61, 82, 125, 74, 70, 63, 172, 65, 74, 75, 132, 0,
  144, 135, 143, 132, 128, 128, 144, 140, 128, 132, 145, 130, 140, 122, 100, 61,
  123, 140, 132, 164, 160, 140, 140, 153, 145, 179, 145, 148, 120, 90, 80, 100, 92
]
let keyNumbers = [
  11, 7, 9, 5, 10, 12, 9, 5, 8, 2, 4, 4, 11, 2, 11, 1, 9, 4, 5, 6, 4, 6, 1, 12, 8, 8,
  0, 10, 6, 8, 6, 5, 7, 4, 3, 7, 5, 7, 2, 5, 5, 9, 0,
  11, 3, 3, 11, 10, 12, 4, 1, 2, 11, 5, 11, 7, 11, 4, 8,
  8, 7, 6, 12, 9, 2, 2, 9, 11, 2, 4, 12, 5, 8, 6, 12, 3
]
let keyModes = [
  "A", "A", "A", "A", "B", "B", "A", "A", "A", "A", "B", "A", "B",
  "B", "A", "B", "A", "A", "B", "A", "B", "B", "B", "B", "B", "B",
  "", "A", "A", "A", "A", "B", "B", "B", "A", "B", "A", "A", "B", "A", "A", "A", "",
  "A", "A", "A", "A", "A", "A", "B", "B", "A", "A", "B", "A", "A", "A", "A", "A",
  "B", "B", "A", "A", "A", "A", "A", "A", "A", "A", "B", "A", "A", "A", "A", "B", "B"
]

// COLORS
// day 0 (newest) -> day 6 (oldest)
let dayColors = ["#ff5a5f", "#ff9f43", "#feca57", "#7bed9f", "#48dbfb", "#5f7cff", "#a55eea"]
// short, medium, long
let lengthColors = ["#9ad1ff", "#ffffff", "#ff8fab"]
// Camelot keys 1–12
let keyColors = ["#4cd6c0", "#7be08f", "#b6e36b", "#e8df6a", "#f5b46a", "#f58f7c",
                 "#f283a8", "#e07ad1", "#c27ff0", "#8f8cf5", "#6aa9f2", "#56c8e8"]

let modeNames = ["1 · by day (red = newest, purple = oldest)",
                 "2 · by length (blue = short, white = medium, pink = long)",
                 "3 · by key (filled = minor, outline = major, grey = no data)"]

// BUST SLOTS
let slotX = []
let slotY = []
let gap = 40

let mode = 1
let startFrame = 0

// SETUP
function setup() {
  let cnv = createCanvas(600, 600)
  cnv.parent("sketch") // put the canvas inside <div id="sketch"> on the page
  // build the bust shape
  for (let y = gap / 2; y < height; y += gap) {
    for (let x = gap / 2; x < width; x += gap) {
      let inHead = dist(x, y, 300, 190) < 115
      let inNeck = x > 245 && x < 355 && y > 280 && y < 370
      let inShoulders = dist(x, y, 300, 680) < 320 && y > 360

      if (inHead || inNeck || inShoulders) {
        slotX.push(x)
        slotY.push(y)
      }
    }
  }

  // check array lengths
  print("songs: " + titles.length)
  print("artists: " + artists.length + " · durations: " + durations.length + " · days: " + daysAgo.length)
  print("slots in the bust: " + slotX.length)

  // wait for the play button
  noLoop()
}

// DRAW
function draw() {
  background("#111")

  // empty slots
  noStroke()
  fill("#2a2a2a")
  for (let i = 0; i < slotX.length; i++) {
    circle(slotX[i], slotY[i], 4)
  }

  let t = frameCount - startFrame
  let hovered = -1

  for (let i = 0; i < titles.length; i++) {
    // oldest songs appear first
    let appearAt = (titles.length - i) * 6

    if (i < slotX.length && t > appearAt) {
      let x = slotX[i]
      let y = slotY[i]

      // longer song = bigger dot
      let s = 6 + durations[i] / 20

      // pulse on the beat
      if (bpms[i] > 0) {
        let beat = 3600 / bpms[i]
        if (t % beat < 5) {
          s += 5
        }
      }

      if (mode == 1) {
        noStroke()
        fill(dayColors[daysAgo[i]])
      } else if (mode == 2) {
        noStroke()
        if (durations[i] < 160) {
          fill(lengthColors[0])
        } else if (durations[i] < 240) {
          fill(lengthColors[1])
        } else {
          fill(lengthColors[2])
        }
      } else {
        if (keyNumbers[i] == 0) {
          // no key data
          noFill()
          stroke("#555")
          strokeWeight(1)
          s = 8
        } else if (keyModes[i] == "A") {
          noStroke()
          fill(keyColors[keyNumbers[i] - 1])
        } else {
          noFill()
          stroke(keyColors[keyNumbers[i] - 1])
          strokeWeight(2)
        }
      }

      circle(x, y, s)

      if (dist(mouseX, mouseY, x, y) < 18) {
        hovered = i
      }
    }
  }

  // LABELS
  noStroke()
  fill("white")
  textSize(12)
  text(modeNames[mode - 1], 15, 22)
  fill("#888")
  text("press 1 / 2 / 3 to change the story · r to replay · hover a dot", 15, 40)

  if (hovered >= 0) {
    let minutes = int(durations[hovered] / 60)
    let seconds = durations[hovered] % 60
    if (seconds < 10) {
      seconds = "0" + seconds
    }
    fill("white")
    textSize(14)
    text(titles[hovered], 15, 66)
    fill("#aaa")
    textSize(12)
    text(artists[hovered] + " · " + minutes + ":" + seconds + " · day " + (7 - daysAgo[hovered]) + " of 7", 15, 84)
  }
}

// EVENT
function keyPressed() {
  if (key == "1") {
    mode = 1
  }
  if (key == "2") {
    mode = 2
  }
  if (key == "3") {
    mode = 3
  }
  if (key == "r") {
    startFrame = frameCount
  }
}
