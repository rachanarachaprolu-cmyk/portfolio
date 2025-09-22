//In this section I am setting up the Pink Jharokha function. I am using three conditional statement to create the color variations in the elements of the pinkJharokha.
//I am setting a boolean parameter here which I am later using to toggle on/off in my column_unit function to decide which jharokhatype is printed in my pattern.
//I am using conditional statements throughout the code to decide the color variations that will be printed
function pinkJharokha(X, Y, jharokhatype) {
    push();
    translate(X, Y);
    strokeWeight(2); // Shape-stroke weight
    //Setting up Jharokha background - Pink background
    beginShape();
    if (jharokhatype) {
        stroke("#E800D8"); // Shape-stroke 1
        fill("#FFBBF9"); // Shape-fill 1 (light pink)
    } else {
        stroke("#FFBBF9"); // Shape-stroke 2
        fill("#E800D8"); // Shape-fill 2 (dark pink)
    } //All the lines in the jharokha
    vertex(21, 31); // Vertex 1
    vertex(21, 21); // Vertex 2
    vertex(31, 21); // Vertex 3
    bezierVertex(31, 21, 31, 1, 51, 1); // Arc 1
    bezierVertex(51, 1, 71, 1, 71, 21); // Arc 2
    vertex(71, 21); // Vertex 4
    vertex(81, 21); // Vertex 5
    vertex(81, 31); // Vertex 6
    bezierVertex(81, 31, 101, 31, 101, 51); // Arc 3
    bezierVertex(101, 51, 101, 71, 81, 71); // Arc 4
    vertex(81, 71); // Vertex 7
    vertex(81, 81); // Vertex 8
    vertex(71, 81); // Vertex 9
    bezierVertex(71, 81, 71, 101, 51, 101); // Arc 5
    bezierVertex(51, 101, 31, 101, 31, 81); // Arc 6
    vertex(31, 81); // Vertex 10
    vertex(21, 81); // Vertex 11
    vertex(21, 71); // Vertex 12
    bezierVertex(21, 71, 1, 71, 1, 51); // Arc 7
    bezierVertex(1, 51, 1, 31, 21, 31); // Arc 8
    endShape(); // Setting up the flower inside the pink bg
    beginShape();
    if (jharokhatype) {
        stroke("#3A0251"); // Shape-stroke 1
        fill("#FF00CF"); // Shape-fill 1 (Dark pink petals)
    } else {
        stroke("#3A0251"); // Shape-stroke 2
        fill("#FFBBF9"); // Shape-fill 2 (light pink petals)
    }
    vertex(51, 51); // Vertex 1
    bezierVertex(51, 51, 31, 51, 31, 31); // Arc 1
    bezierVertex(31, 31, 51, 31, 51, 51); // Arc 2
    bezierVertex(51, 51, 51, 31, 71, 31); // Arc 3
    bezierVertex(71, 31, 71, 51, 51, 51); // Arc 4
    bezierVertex(51, 51, 71, 51, 71, 71); // Arc 5
    bezierVertex(71, 71, 51, 71, 51, 51); // Arc 6
    bezierVertex(51, 51, 51, 71, 31, 71); // Arc 7
    bezierVertex(31, 71, 31, 51, 51, 51); // Arc 8
    endShape(); // Setting up the dots around the flower
    beginShape();
    if (jharokhatype) {
        stroke("#3A0251"); // Shape-stroke 1
        fill("#FF00CF"); // Shape-fill 1 (Dark pink dots)
    } else {
        stroke("#3A0251"); // Shape-stroke 2
        fill("#FFBBF9"); // Shape-fill 2 (Light pink dots)
    }
    circle(51, 26, 8); // up-dot
    circle(76, 51, 8); // left-dot
    circle(51, 76, 8); // bott-dot
    circle(26, 51, 8); // right-dot
    endShape();
    pop();
}
