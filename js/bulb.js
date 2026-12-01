// =========================================================
// Issue #1: Light bulb switch  [Easy]
// Card on the page: "Hostel Room Light"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #bulb                                        the bulb image
//   #bulbBtn                                     the Turn On / Turn Off button
//
// What to build:
//   1. Select #bulb and #bulbBtn and store them in variables.
//   2. Create a variable isOn = false to remember if the light is on.
//   3. When #bulbBtn is clicked, flip isOn (true becomes false, false becomes true).
//   4. If the light is ON: set the image src to "assets/bulb-on.svg", set alt to "Light
//      bulb is on", add the class "on" to #bulb, and change the button text to "Turn Off".
//   5. If the light is OFF: set src back to "assets/bulb-off.svg", alt to "Light bulb is
//      off", remove the class "on", and change the button text to "Turn On".
//
// Concepts: getElementById, addEventListener("click"), a true/false variable, img.src, classList.add / classList.remove, textContent
// Bonus (optional): Also turn the light off automatically after 10 seconds using setTimeout.
// =========================================================

// Write your code below this line

const bulb = document.getElementById("bulb");
const bulbBtn = document.getElementById("bulbBtn");

let isOn = false;

bulbBtn.addEventListener("click", function () {
    isOn = !isOn;

    if (isOn) {
        // Turn ON the bulb
        bulb.src = "assets/bulb-on.svg";
        bulb.alt = "Light bulb is on";
        bulb.classList.add("on");
        bulbBtn.textContent = "Turn Off";
    } else {
        // Turn OFF the bulb
        bulb.src = "assets/bulb-off.svg";
        bulb.alt = "Light bulb is off";
        bulb.classList.remove("on");
        bulbBtn.textContent = "Turn On";
    }
});


