document.addEventListener("DOMContentLoaded", handlePageReady);

var clockInterval;

function handlePageReady() {
    //window.addEventListener("mousemove", handleMouseMove);
    clockInterval = setInterval(handleClockInterval, 2000);
    updateClock();
}

function handleClockInterval() {
    updateClock();
}

function turnOnWord(className) {
    var lettersToTurnOn = document.getElementsByClassName(className);
    var i;
    var limit = lettersToTurnOn.length
    var letter;
    for (i = 0; i < limit; i++) {
        letter = lettersToTurnOn[i];
        letter.classList.add("letterOn");
    }
}

/* function handleMouseMove(event) {
    var Ratio = event.pageX / window.innerWidth;
    var yRatio = event.pageY / window.innerHeight;
    var hours = Math.floor(24 * Ratio);
    var minutes = Math.floor(60 * yRatio);

    var date = new Date();
    date.setHours(hours);
    date.setMinutes(minutes);

    updateClock(date);
}  */

function updateClock(date) {
    if (date == null) {
        date = new Date();
    }

    clearClock();

    var hours = date.getHours();
    var minutes = date.getMinutes();

    var minutesRounded = Math.round(minutes / 10) * 10

    if (minutesRounded == 60) {
        minutesRounded = 0
        hours = addOneToHours(hours);
    } else if (minutesRounded >= 40) {
        hours = addOneToHours(hours);
        turnOnWord("wordTo");
    } else if (minutesRounded > 0) {
        turnOnWord("wordPast");
    }

    turnOnWord("wordMinutes" + minutesRounded);

    var hours12;
    if (hours == 12) {
        hours12 = hours;
    } else {
        hours12 = hours % 12;
    }

    turnOnWord("wordhour" + hours12);

    if (hours > 0 && hours < 12) {
        turnOnWord("wordInThe");
        turnOnWord("wordMorning");
    } else if (hours > 12 && hours < 17) {
        turnOnWord("wordInThe");
        turnOnWord("wordAfter");
    } else if (hours >= 17 && hours < 21) {
        turnOnWord("wordInThe");
        turnOnWord("wordEvening");
    } else if (hours >= 21) {
        turnOnWord("wordInThe");
        turnOnWord("wordNight");
    }
}

function clearClock() {
    var lettersToTurnOn = document.getElementsByClassName("letter");
    var i;
    var limit = lettersToTurnOn.length;
    var letter;
    for (i = 0; i < limit; i++) {
        letter = lettersToTurnOn[i];
        letter.classList.remove("letterOn");
    }
}

function addOneToHours(hours) {
    if (hours < 23) {
        hours++;
    } else {
        hours = 0;
    }

    return hours;
} 