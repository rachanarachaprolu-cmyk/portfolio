//In this section I am setting up the lotus function. I am using a nested conditional statement to create the three color variations of the lotus.
//I am passing the lotustype as a parameter here which will be useful to me later when I decide which lotustype needs to be printed in a particular column.
function lotus(X, Y, lotustype) {
    push();
    translate(X, Y);
    stroke("#FFCE00"); //stem of the lotus
    strokeWeight(4); // line-stroke weight
    line(58, 92, 58, 62); //Setting up the top lotus petals
    beginShape();
    vertex(58, 62);
    strokeWeight(2); // Shape-stroke weight
    if (lotustype == 3) {
        stroke("#E800D8"); //3rd lotus stroke color
        fill("#FFBBF9"); //3rd lotus fill color
    } else if (lotustype == 2) {
        stroke("#041449"); //2nd lotus stroke color
        fill("#FF00DB"); //2nd lotus fill color
    } else if (lotustype == 1) {
        stroke("#E800D8"); //1st lotus stroke color
        fill("#D792F4"); //1st lotus fill color
    }
    bezierVertex(58, 62, 18, 62, 18, 22); // Arc 1
    bezierVertex(18, 22, 58, 22, 58, 62); // Arc 2
    bezierVertex(58, 62, 58, 22, 98, 22); // Arc 3
    bezierVertex(98, 22, 98, 62, 58, 62); // Arc 4
    endShape(); //Setting up lotus base petals
    beginShape();
    vertex(58, 62);
    bezierVertex(58, 62, 30, 88, 2, 60); // Arc 5
    bezierVertex(2, 60, 30, 32, 58, 62); // Arc 6
    bezierVertex(58, 62, 28, 32, 58, 2); // Arc 7
    bezierVertex(58, 2, 88, 32, 58, 62); // Arc 8
    bezierVertex(58, 62, 33, 47, 58, 12); // Arc 9
    bezierVertex(58, 12, 83, 47, 58, 62); // Arc 10
    bezierVertex(58, 62, 86, 32, 116, 62); // Arc 11
    bezierVertex(116, 62, 86, 88, 58, 62); // Arc 12
    endShape();
    pop();
}
