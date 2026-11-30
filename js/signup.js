// =========================================================
// Issue #12: Coding Club signup validation  [Medium]
// Card on the page: "Join the Coding Club"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #signupForm                                  the form
//   #signupName, #signupEmail, #signupPassword   the inputs
//   #nameError, #emailError, #passwordError      the error messages
//   #signupSuccess                               the success message
//
// What to build:
//   1. Listen for "submit" on #signupForm and call event.preventDefault().
//   2. Name must not be empty. Error: "Name is required".
//   3. Email must contain "@" and ".". Error: "Enter a valid email".
//   4. Password must be at least 8 characters. Error: "Password must be at least 8
//      characters".
//   5. For every wrong field, show its error and add the class "input-error" to the input.
//      For every correct field, clear its error and remove the class.
//   6. If everything is correct, show "Welcome to the Coding Club, <name>!" in
//      #signupSuccess and clear the form with form.reset(). Otherwise clear
//      #signupSuccess.
//
// Concepts: submit event, preventDefault, input.value, string methods (trim, includes, length), classList
// Bonus (optional): Check the email while the user types (the input event) instead of only on submit.
// =========================================================

// Write your code below this line

