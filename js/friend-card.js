// =========================================================
// Issue #2: Add Friend card  [Easy]
// Card on the page: "People You May Know"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #friendBtn                                   the Add Friend button
//   #friendStatus                                the status text that says Stranger
//
// What to build:
//   1. Select #friendBtn and #friendStatus.
//   2. Create a variable isFriend = false.
//   3. On click, flip isFriend.
//   4. If they are friends: status text "Friends" with the class "friends", button text
//      "Remove Friend" with the class "added".
//   5. If not: status text "Stranger" (remove "friends"), button text "Add Friend" (remove
//      "added").
//
// Concepts: click events, a true/false variable, textContent, classList.toggle or add/remove, the ternary operator
// Bonus (optional): Show a small message "Friend request sent!" in the status for 2 seconds (setTimeout) before it changes to "Friends".
// =========================================================

// Write your code below this line

const friendBtn = document.getElementById("friendBtn");
const friendStatus = document.getElementById("friendStatus");

let isFriend = false;
let timer;

friendBtn.addEventListener("click", function () {
    isFriend = !isFriend;

    clearTimeout(timer);

    if (isFriend) {
        friendStatus.textContent = "Friend request sent!";
        
        friendBtn.textContent = "Remove Friend";
        friendBtn.classList.add("added");

        timer = setTimeout(function () {
            friendStatus.textContent = "Friends";
            friendStatus.classList.add("friends");
        }, 2000);

    } else {
        friendStatus.textContent = "Stranger";
        friendStatus.classList.remove("friends");

        friendBtn.textContent = "Add Friend";
        friendBtn.classList.remove("added");
    }
});

