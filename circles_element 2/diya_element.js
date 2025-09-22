//In this section I am setting up the diya function. I am using one conditional statement to create the color variations for the diyatype.
//I am setting a boolean parameter here which I am later using to toggle on/off in my column_unit function to decide which diyatype is printed in my pattern.
function diya(X, Y, diyatype) {
    push();
    translate(X, Y);
    strokeWeight(2); // Shape-stroke weight
    //Setting up diya background
    beginShape();
    if (diyatype) {
        fill("#059DC1"); // variant 1
        stroke("#00D9EA"); // bg Shape-stroke 1
    } else {
        fill("#A6EEFF"); // variant 2
        stroke("#059DC1"); // bg Shape-stroke 2
    }
    vertex(40, 60); // Vertex 1
    vertex(60, 60); // Vertex 2
    vertex(60, 40); // Vertex 3
    bezierVertex(60, 40, 80, 40, 80, 20); // Arc 1
    bezierVertex(80, 20, 80, 40, 100, 40); // Arc 2
    vertex(100, 40); // Vertex 4
    vertex(100, 60); // Vertex 5
    vertex(120, 60); // Vertex 6
    bezierVertex(120, 60, 120, 80, 140, 80); // Arc 3
    bezierVertex(140, 80, 120, 80, 120, 100); // Arc 4
    vertex(120, 100); // Vertex 7
    vertex(100, 100); // Vertex 8
    vertex(100, 120); // Vertex 9
    bezierVertex(100, 120, 80, 120, 80, 140); // Arc 5
    bezierVertex(80, 140, 80, 120, 60, 120); // Arc 6
    vertex(60, 120); // Vertex 10
    vertex(60, 100); // Vertex 11
    vertex(40, 100); // Vertex 12
    bezierVertex(40, 100, 40, 80, 20, 80); // Arc 7
    bezierVertex(20, 80, 40, 80, 40, 60); // Arc 8
    endShape(); // Setting up the diya flame
    beginShape();
    stroke("#3A0251"); // Shape-stroke
    fill("#FFCE00"); // Shape-fill
    vertex(80, 80);
    bezierVertex(80, 80, 92, 65, 80, 50);
    bezierVertex(80, 50, 68, 65, 80, 80);
    endShape(); // Setting up the diya fill
    beginShape();
    noStroke();
    fill("#5D007F");
    vertex(60, 80);
    vertex(100, 80);
    bezierVertex(100, 80, 100, 100, 80, 100);
    bezierVertex(80, 100, 60, 100, 60, 80);
    endShape(); // Setting up the inner diya texture (semicircular line in the diya body)
    beginShape();
    stroke("#FFCE00");
    noFill();
    vertex(90, 80);
    bezierVertex(90, 80, 90, 90, 80, 90);
    bezierVertex(80, 90, 70, 90, 70, 80);
    endShape(); // Setting up the diya border
    beginShape();
    stroke("#3A0251");
    noFill();
    vertex(60, 80);
    vertex(100, 80);
    bezierVertex(100, 80, 100, 100, 80, 100);
    bezierVertex(80, 100, 60, 100, 60, 80);
    endShape();
    pop();
}
