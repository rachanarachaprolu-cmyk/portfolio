//In this section I am setting up the function for the circles that surround both the diya and the kite.
function circles(X, Y, diya, variant) {
    push();
    translate(X, Y);
    noStroke();
    let circles_count = 3; //Kite i.e., !diya has 3 circles
    if (diya) circles_count = 4; //diya has 4 circles
    beginShape(); // I have drawn my circles using the rotate function.
    for (let i = 1; i <= circles_count; i++) {
        push();
        if (diya) {
            /*If the circles are being printed around the diya, the intial position is (80,80)
       and 2 different variants (blue and purple) of the 2nd circle are printed else, yellow circle is printed*/
            translate(80, 80);
            if (i != 2) {
                fill("#FFCE00"); //Yellow circle
            } else if (variant) {
                fill("#A6EEFF"); //Blue circle
            } else {
                fill("#D792F4"); //Purple circle
            }
        } else {
            /*If the circles are being printed around the kite, the intial position is (80,51)
       all three circles will have a yellow color*/
            translate(80, 51);
            fill("#FFCE00");
        } // Rotating the circle from the intial position (centre position) by i*90 degrees
        // The rotate function only accepts radians
        rotate(i * radians(90));
        circle(0, -75, 10); // Only one dot is shown becuase we rotate the same dot wrt the initial point by 90, 180, 270 and 360 deg.
        pop();
    }
    endShape();
    pop();
}
