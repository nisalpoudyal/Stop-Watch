let seconds = 0;
let tens = 0;

const getSeconds = document.querySelector("#seconds");
const getTens = document.querySelector("#tens");
const startBtn = document.querySelector("#start-btn");
const resetBtn = document.querySelector("#reset-btn");
const stopBtn = document.querySelector("#stop-btn");
let interval;

startBtn.addEventListener("click", () => {
    clearInterval(interval);
    interval = setInterval(startTimer, 10);
});

stopBtn.addEventListener("click", ()=> {
    clearInterval(interval);
});


resetBtn.addEventListener("click", ()=> {
    clearInterval(interval);
    tens = "00"; 
    seconds = "00";
    getTens.innerHTML = tens;
    getSeconds.innerHTML = seconds;
});


const startTimer = () => {
    tens++;
   if (tens > 9) {
        getTens.innerHTML = tens;
    }
    if (tens > 99) {
        // console.log(seconds);
        
        seconds++;
        getSeconds.innerHTML = "0" + tens;
        tens = 0;
        getTens.innerHTML = "0" + 0;
    }
    if (seconds > 0) {
        getSeconds.innerHTML = seconds;
    }
}
