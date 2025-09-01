/* Sources:
https://editor.p5js.org/swostikpati/sketches/3W7yvJ3yo
stackoverflow.com/questions/64245625/
https://stackoverflow.com/questions/13093126/insert-unicode-character-into-javascript
https://www.youtube.com/watch?v=ja6khY7w_FY
how-to-draw-all-emojis-using-p5-js
https://p5js.org/reference/p5/random/ */


//array containing all the tarot cards unicode.
let Tarot = ['\u{1F0A1}', '\u{269D}', '\u{1F0A4}', '\u{1F0A2}', '\u{1F0A3}', '\u{1F0A5}', '\u{1F0A6}', '\u{1F0A7}', '\u{1F0A8}', '\u{1F0A9}', '\u{1F0AA}', '\u{1F0AB}', '\u{1F0AC}', '\u{1F0AD}', '\u{1F0AE}', '\u{1F0B1}', '\u{1F0B2}','\u{1F0CE}', '\u{1F0DF}', '\u{0FCA}', '\u{2660}', '\u{2663}', '\u{263D}']; 

let strokeW = 2
let s = 40; // initialize the stroke of each shape to 20

function setup() {
    createCanvas(windowWidth, windowHeight); 
    textAlign(CENTER, CENTER); 
    frameRate(8); // movement of emojis.
    strokeWeight(strokeW); //controls stroke on the invidual emojis.
    stroke(0); // stroke color - black
}

function draw() {
    console.log(mouseY, height);
    background(0); //updating bg
    textSize(s); 
    

    for (let i = 0; i < width; i += s) {
        for (let j = 0; j < height; j += s) {
            fill(random(255), random(255), random(255)); //random color of the tarot card
            text(random(Tarot), i + s / 2, j + s / 2); // places a random Tarot symbol at 'i' & 'j' grid location.
        }
    }
}

// function to change the size and stroke weight of the squares on mouse movement
function mouseMoved() {
    s = map(mouseX, 0, width, 10, 50); // map the size of the shapes to the x position of the mouse
    strokeW = map(mouseY, 0, height, 1, 15); // map the stroke weight to the y position of the mouse
    strokeWeight(strokeW); // update the stroke weight with the new mapped value
}



function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}  