function diya_kite_unit(X, variant1) {
    //when variant1 is true it refers to column 0, if false its column 1
    /*In this section I am setting the counter for the rows in a column as 0. This will help me dynamically
   define the number of rows being printed in each column.
   Aditionally I am also initializing the X and Y positions of the Diya and the Kite*/
    let rows = 0;
    let diya_Y = 160; //height of diya unit
    let kite_Y = 112; //height of kite unit
    // The Diameter of each of the circles is 10px. I am initializing the Y position of circles as 20 as I am adding a 10 pixel padding between the kite and the circle.
    let circles_Y = 20; /* A Minimum padding of 20px padding is present at the top and bottom of the pattern combined.
   The first columns intial print position is 10px.*/
    let working_height = height - 20;
    let current_Y = 10; /*The while loop calculates the number of rows. The first row's element should be a diya, so the conditional statemnt in the loop checks
   if the working height permits the expected element to be printed and then moves to the next.
   Based on the pattern, if even number of rows are present, a diya is printed, else a Kite.*/
    while (
        (rows % 2 == 0 && working_height >= diya_Y) ||
        (rows % 2 == 1 && working_height >= kite_Y + circles_Y)
    ) {
        if (rows % 2 == 0 && working_height >= diya_Y) {
            rows++;
            working_height -= diya_Y;
        } else if (rows % 2 == 1 && working_height >= kite_Y + circles_Y) {
            rows++;
            working_height -= kite_Y + circles_Y;
        }
    } /* Any for loop consists of the following:
     1. Initialization
     2. Condition
     3. Body
     4. Updation */
    for (let i = 1; i <= rows; i++) {
        // Column0 is Variant1, in the else its the !variant1
        if (variant1) {
            // If the following condition is true and the row position is odd, diya is printed, else kite.
            if (i % 2 == 1) {
                //This is the row for diya
                if (i % 4 == 1) {
                    diya(10 + X, current_Y, true); //dark blue diya
                    circles(10 + X, current_Y, true, true); // blue circle variant
                } else {
                    diya(10 + X, current_Y, false); //light blue diya
                    circles(10 + X, current_Y, true, false); // purple circle variant
                }
                current_Y += 10 + diya_Y; // 10 (padding between diya&kite) + unit height to print next kite element
            } //This is the row for kite
            else {
                if (i % 4 == 2) {
                    kite(10 + X, current_Y, true); //light purple kite is printed here
                } else {
                    kite(10 + X, current_Y, false); //dark purple kite is printed here
                }
                circles(10 + X, current_Y, false, true); // variant insignificant because only yellow circles are printed with kite
                current_Y += 10 + kite_Y; // 10 (padding between diya&kite) + unit height to print next diya element
            }
        } else {
            //This is !variant1 (means column 1)
            // If the following condition is true and the row position is odd diya is printed, else kite.
            if (i % 2 == 1) {
                //This is the row for diya
                if (i % 4 == 3) {
                    diya(10 + X, current_Y, true); //dark blue diya
                    circles(10 + X, current_Y, true, false); // purple circle variant
                } else {
                    diya(10 + X, current_Y, false); //light blue diya
                    circles(10 + X, current_Y, true, true); // blue circle variant
                }
                current_Y += 10 + diya_Y; // 10 (padding between diya&kite) + unit height to print next kite element
            } //This is the row for kite
            else {
                if (i % 4 == 0) {
                    kite(10 + X, current_Y, true); //light purple kite is printed here
                } else {
                    kite(10 + X, current_Y, false); //dark purple kite is printed here
                }
                circles(10 + X, current_Y, false, true); // variant insignificant because only yellow circles are printed with kite
                current_Y += 10 + kite_Y; // 10 (padding between diya&kite) + unit height to print next diya element
            }
        }
    }
}
function pinkJharokha_lotus_unit(X, variant1, column_no) {
    let rows = 0; //defining the rows for individual column
    let pinkJharokha_Y = 102; // height of pink jharokha unit
    let lotus_Y = 94; // height of lotus unit
    let current_Y = 110; //column print initial position
    let working_height = height - 110;
    while (
        (rows % 2 == 0 && working_height >= pinkJharokha_Y) ||
        (rows % 2 == 1 && working_height >= lotus_Y)
    ) {
        if (rows % 2 == 0 && working_height >= pinkJharokha_Y) {
            //If the height permits, another row is added to the row counter
            rows++; //if even number of rows are present, pinkJharokha is printed, else lotus.
            working_height -= pinkJharokha_Y + 50; //50 (padding between jharokha&lotus) + unit height to print next lotus element
        } else if (working_height >= lotus_Y) {
            rows++;
            working_height -= lotus_Y + 50; //50 (padding between jharokha&lotus) + unit height to print next jharokha element
        }
    }
    for (let i = 1; i <= rows; i++) {
        // If the following condition is true and the row position is odd, pinkJharokha is printed, else lotus.
        if (i % 2 == 1) {
            //This is for the pink Jharokha
            if (variant1) {
                // Column0 is Variant1, in the else its the !variant1
                // If the following condition is true and the row is in the 1st position then light pink jharokha, else dark pink jharokha.
                if (i % 4 == 1) {
                    pinkJharokha(X + 130, current_Y, true); //light pink jharokha
                } else {
                    pinkJharokha(X + 130, current_Y, false); //dark pink jharokha
                }
            } else {
                // If the following condition is true and the row is in the 3rd position then light pink jharokha, else dark pink jharokha.
                if (i % 4 == 3) {
                    pinkJharokha(X + 130, current_Y, true); //light pink jharokha
                } else {
                    pinkJharokha(X + 130, current_Y, false); //dark pink jharokha
                }
            }
            current_Y += 50 + pinkJharokha_Y; //50 (padding between jharokha&lotus) + unit height to print next lotus element
        } else {
            // I am using 3 different vairations of lotus here
            if ((column_no + 1) % 2 == 0)
                //2nd variation of the lotus appears every 2nd time
                lotus(X + 122, current_Y, 2);
            // Dark pink lotus is the 2nd variant
            else if ((column_no + 1) % 4 == 1)
                // If the column is in the 1st position, the Light purple lotus is printed
                lotus(X + 122, current_Y, 1);
            // Light purple lotus is variant 1
            else if ((column_no + 1) % 4 == 3)
                // If the column is in the 3rd position, the Light pink lotus is printed
                lotus(X + 122, current_Y, 3); //Light pink lotus is variant 3
            current_Y += 45 + lotus_Y; // 50 (padding between jharokha&lotus) + unit height to print next jharokha element
        }
    }
}
