// =========================================================
// Issue #14: Random student card (API)  [Hard]
// Card on the page: "Meet a New Student"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #userBtn                                     the button
//   #userImg                                     the photo
//   #userName, #userEmail, #userLocation         the text fields
//   #userStatus                                  the loading or error message
//
// What to build:
//   1. When #userBtn is clicked, run an async function.
//   2. Before the request: show "Loading..." in #userStatus (remove the class "error") and
//      disable the button.
//   3. Inside try: await fetch("https://randomuser.me/api/"), then await response.json().
//      The person is data.results[0].
//   4. Show: photo from picture.large, name as first + " " + last, the email, and location
//      as city + ", " + country. Clear #userStatus.
//   5. In catch: show "Could not load a student. Try again." in #userStatus and add the
//      class "error".
//   6. In finally: enable the button again.
//
// Concepts: async / await, fetch, response.json(), nested objects, try / catch / finally, disabled
// Bonus (optional): Load one student automatically when the page opens.
// =========================================================

// Write your code below this line

