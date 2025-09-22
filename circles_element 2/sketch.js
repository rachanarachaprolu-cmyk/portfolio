//setting up the pattern
function setup() {
    createCanvas(1080, 610);
    background(7, 42, 119); //assigning the values
    let diya_kite_width = 160; // Size of diya_kite unit width
    let pinkJharokha_lotus_width = 116; // size of the pinkJharokha_lotus unit width
    let diya_kite_columns = Math.floor(width / (diya_kite_width + 20)); //20 for the left and right padding before and after the circles
    let pinkJharokha_lotus_columns =
        Math.floor((width - 122) / (pinkJharokha_lotus_width + 64)); // 122 = the padding from the left towards the jharokha+lotus unit. 64 is the width between the two jharokha+lotus columns.
    //conditional statements - deciding the printing sequence.
    //Column #0 (i.e., all even column indexes) = Variant1, Column #1 (i.e., all odd column indexes) =!variant1
    for (let i = 0; i < diya_kite_columns; i++) {
        // when the i is less than the number of columns, an additional column is added.
        // We start with column 0 as the first column. Every even column starts with dark diya on top, else with light diya.
        if (i % 2 == 0) diya_kite_unit((diya_kite_width + 20) * i, true);
        //Multiply by i to determine X position of the column.
        else diya_kite_unit((diya_kite_width + 20) * i, false);
    } //this command, shows the pinkJharokha_lotus unit width.
    for (let i = 0; i < pinkJharokha_lotus_columns; i++) {
        //when the i is less than the number of columns, an additional column is added.
        // We start with column 0 as the first column. Every even column starts with light pinkJharokha on top, else with dark pinkJharokha.
        if (i % 2 == 0)
            pinkJharokha_lotus_unit(
                (pinkJharokha_lotus_width + 64) * i,
                true,
                i
            );
        //Multiply by i to determine X position of the column.
        //also passing the column number to determine which lotus is to be printed
        else
            pinkJharokha_lotus_unit(
                (pinkJharokha_lotus_width + 64) * i,
                false,
                i
            );
    }
}
