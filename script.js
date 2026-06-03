let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let timer = null;

function updateDisplay() {
    document.getElementById("minutes").innerText =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerText =
        String(seconds).padStart(2, "0");

    document.getElementById("milliseconds").innerText =
        String(milliseconds).padStart(2, "0");
}

function startStopwatch() {

    if(timer !== null) return;

    timer = setInterval(() => {

        milliseconds++;

        if(milliseconds === 100){
            milliseconds = 0;
            seconds++;
        }

        if(seconds === 60){
            seconds = 0;
            minutes++;
        }

        updateDisplay();

    },10);
}

function pauseStopwatch() {
    clearInterval(timer);
    timer = null;
}

function resetStopwatch() {

    clearInterval(timer);
    timer = null;

    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    updateDisplay();

    document.getElementById("laps").innerHTML = "";
}

function recordLap() {

    const lapTime =
    `${String(minutes).padStart(2,'0')} :
     ${String(seconds).padStart(2,'0')} :
     ${String(milliseconds).padStart(2,'0')}`;

    let li = document.createElement("li");
    li.innerText = "✨ Magic Moment: " + lapTime;

    document.getElementById("laps").appendChild(li);
}