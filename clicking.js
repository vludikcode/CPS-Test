let click_button = document.getElementById("ClickButtonFrame");
let restart_button = document.getElementById("RestartButtonFrame")

let time_h1 = document.getElementById("TimeH1");
let clicks_h1 = document.getElementById("ClicksH1");

let clicks = 0;
let btn_pressed = false;

function showClicks() {
    clicks_h1.innerText = "Your clicks: " + clicks;
}

function disableButton() {
    click_button.disabled = true;
    btn_pressed = false;
}

function startTimer() {
    time_h1.innerText = "5s";

    setTimeout(() => time_h1.innerText = "4s", 1000);
    setTimeout(() => time_h1.innerText = "3s", 2000);
    setTimeout(() => time_h1.innerText = "2s", 3000);
    setTimeout(() => time_h1.innerText = "1s", 4000);
    setTimeout(() => time_h1.innerText = "0s", 5000);

    setTimeout(disableButton, 5000);
}

click_button.addEventListener("click", function () {

    if (!btn_pressed) {
        btn_pressed = true;
        startTimer();
    }

    clicks++;
    showClicks();
});

restart_button.addEventListener("click", function () {
    location.reload(true)
})