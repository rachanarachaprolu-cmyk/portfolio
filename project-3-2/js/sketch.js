/* Sources for reference and inspiration:
- Simplex noise library: https://github.com/jwagner/simplex-noise.js
- Sketch examples and visual tutorials:
  https://editor.p5js.org/jonfroehlich/sketches/5amFNBs0_
  https://editor.p5js.org/kangabru/sketches/WIFchWq5y
  https://www.youtube.com/watch?v=UvoABmr4Fdo
  https://www.youtube.com/watch?v=q2IDNkUws-A
  https://editor.p5js.org/paigem/sketches/KLvXoDZZ_ */

// Global variables
let cam, fft, mic;
let bassThreshold = 60;      // Sensitivity threshold for bass energy
let lastFrame;                // Stores the most recent frame from webcam
let ghostColor;               // Current color for ghost/silhouette
let cooldownTime = 200;       // Time delay (ms) between frame captures
let lastCaptureTime = 0;      // Timestamp of the last capture

let simplex, noisePoints = []; // For fog/noise visual effect
let fogScale = 1;             // Current scale of fog animation
let targetFogScale = 1;       // Target scale to interpolate towards

function setup() {
  createCanvas(windowWidth, windowHeight);

  // Initialize Simplex noise for fog effect
  // Creating fog points with an initial position 
  simplex = new SimplexNoise();
  for (let i = 0; i < width; i += 4) {
    for (let j = 0; j < height; j += 4) {
      let r = dist(i, j, width / 2, height / 2);
      let rMax = min(width, height) * 2 / 3;
      if (r < rMax) {
        noisePoints.push(new NoisePoint(i, j));
      }
    }
  }

  // Setup webcam input
  cam = createCapture(VIDEO);
  cam.size(width, height);
  cam.hide();

  // Setup microphone input
  mic = new p5.AudioIn();
  mic.start();

  // Setup FFT to analyze audio
  fft = new p5.FFT();
  fft.setInput(mic);

  // Initialize the lastFrame image
  lastFrame = createImage(width, height);
  ghostColor = color(255); // Default color (white)
}

function draw() {
  drawNoiseFog(); // Continuous fog rendering

  // Trail effect by drawing semi-transparent black rectangle
  fill(0, 15);
  noStroke();
  rect(0, 0, width, height);

  // Audio context - not started message
  if (getAudioContext().state !== 'running') {
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(24);
    text("\uD83D\uDD0A Click to start audio", width / 2, height / 2);
    return;
  }

  // Get audio energy
  fft.analyze();
  let bass = fft.getEnergy("bass");
  cam.loadPixels();

  let now = millis();

  // If bass is high and cooldown passed, capture frame and excite
  if (bass > bassThreshold) {
    targetFogScale = 1.6; // Enhance fog animation when bass hits
    if (now - lastCaptureTime > cooldownTime) { // New image displayed
      lastFrame.copy(cam, 0, 0, width, height, 0, 0, width, height);
      lastFrame.loadPixels();

      // Assign new color for ghost effect
      ghostColor = color(
        random(150, 255),
        random(150, 255),
        random(200, 255)
      );

      lastCaptureTime = now;
      drawExcitedGhost(bass);
    }
  } else {
    targetFogScale = 1.0;
  }

  // Smooth transition for fog scale
  fogScale = lerp(fogScale, targetFogScale, 0.05);
}

function drawExcitedGhost(bassEnergy) {
  let maxExcite = map(bassEnergy, bassThreshold, 255, 0, 8);
  maxExcite = constrain(maxExcite, 0, 12);

  lastFrame.loadPixels();

//Pixels inside the image
  for (let x = 0; x < width; x += 5) {
    for (let y = 0; y < height; y += 5) {
      let i = (x + y * width) * 4; //Index of the pixel in the Array
      let r = lastFrame.pixels[i];
      let g = lastFrame.pixels[i + 1];
      let b = lastFrame.pixels[i + 2];
      let brightness = (r + g + b) / 3;

      if (brightness < 100) {
        let exciteSize = 2 + random(maxExcite);

        fill(
          red(ghostColor),
          green(ghostColor),
          blue(ghostColor),
          255
        );

        noStroke();
        ellipse(x, y, exciteSize, exciteSize);
      }
    }
  }
}

function mousePressed() {
  if (getAudioContext().state !== 'running') {
    getAudioContext().resume();
    mic.start();
  }
}

// Class for fog noise particles
class NoisePoint {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  drawNoisePoint(time, scaleFactor = 1) {
    let r = dist(this.x, this.y, width / 2, height / 2);
    let rMax = min(width, height) * 2 / 6 * scaleFactor;
    let scale = 1 - r / rMax;

    let s = 0.01; // Noise scale
    let nx = simplex.noise4D(this.x * s, this.y * s, time, 0);
    let ny = simplex.noise4D(this.x * s, this.y * s, time, 1);

    let _x = this.x + scale * nx * rMax * 2;
    let _y = this.y + scale * ny * rMax * 2;

    fill(255, 208, 38, 3); // Light yellowish fog
    circle(_x, _y, (1 - scale) * 2 + 1);
  }
}

// Draws all fog particles
function drawNoiseFog() {
  push();
  blendMode(ADD);
  translate(0, 0);

  for (let p = 0; p < noisePoints.length; p++) {
    noisePoints[p].drawNoisePoint(millis() * 0.001, fogScale);
  }

  pop();
}
