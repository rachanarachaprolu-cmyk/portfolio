//In this section I am setting up the kite function. I am using five conditional statement to create the color variations for the kitetype.
//I am setting a boolean parameter here which I am later using to toggle on/off in my column_unit function to decide which kitetype is printed in my pattern.
function kite(X, Y, kitetype) {
    push();
    translate(X - 1, Y);
    strokeWeight(2); // Shape-stroke weight
    // Setting up the Kite background
    beginShape();
    if (kitetype) {
        fill("#D792F4"); //variant 1
        stroke("#3A0251"); //shape-stroke 1
    } else {
        fill("#3A0251"); //variant 2
        stroke("#D792F4"); //shape-stroke 2
    }
    vertex(31, 51); // Vertex 1
    vertex(81, 1); // Vertex 2
    vertex(131, 51); // vertex 3
    vertex(81, 101); // vertex 3
    vertex(31, 51);
    endShape(); // Setting up the bottom triangle
    beginShape();
    if (kitetype) {
        fill("#D792F4"); //variant 1
        stroke("#3A0251"); //shape-stroke 1
    } else {
        fill("#3A0251"); //variant 2
        stroke("#D792F4"); //shape-stroke 2
    }
    vertex(51, 111); // Vertex 1
    vertex(81, 81); // Vertex 2
    vertex(111, 111); // vertex 3
    vertex(51, 111); // vertex 3
    endShape(); // Setting up the inside kite
    beginShape();
    if (kitetype) {
        fill("#5D007F"); //variant 1
        stroke("#3A0251"); //shape-stroke 1
    } else {
        fill("#9836C6"); //variant 2
        stroke("#5D007F"); //shape-stroke 2
    }
    vertex(41, 51); // Vertex 1
    vertex(81, 11); // Vertex 2
    vertex(121, 51); // vertex 3
    vertex(81, 91); // vertex 3
    vertex(41, 51); // Vertex 1
    endShape(); // Setting up the inside kite 2
    beginShape();
    if (kitetype) {
        fill("#D792F4"); //variant 1
        stroke("#3A0251"); //shape-stroke 1
    } else {
        fill("#3A0251"); //variant 2
        stroke("#D792F4"); //shape-stroke 2
    }
    vertex(51, 51); // Vertex 1
    vertex(81, 21); // Vertex 2
    vertex(111, 51); // vertex 3
    vertex(81, 81); // vertex 3
    vertex(51, 51); // Vertex 1
    endShape(); //Setting up the inside circle and the stroke
    beginShape();
    if (kitetype) {
        fill("#5D007F");
        stroke("#3A0251");
    } else {
        fill("#3A0251");
        stroke("#D792F4");
    }
    circle(81, 51, 20); // inside circle + lines
    noFill();
    line(61, 51, 71, 51);
    line(81, 31, 81, 41);
    line(91, 51, 101, 51);
    line(81, 71, 81, 61);
    fill("#A6EEFF"); //top circle
    noStroke();
    circle(81.5, 51.5, 10);
    endShape();
    pop();
}
