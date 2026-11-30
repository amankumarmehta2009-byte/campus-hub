// =========================================================
// Issue #13: Quick JS quiz  [Medium]
// Card on the page: "Quick JS Quiz"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #quizQuestion                                the question text
//   #quizProgress                                the text Question 1 of 3
//   #quizOptions .option                         the 4 option buttons
//   #quizNext                                    the Next button
//   #quizScore                                   the final score
//
// What to build:
//   1. Use the questions array already given below. Keep let index = 0 and let score = 0.
//   2. Write showQuestion(): show the question, "Question X of 3" in #quizProgress, the 4
//      options as the button texts, remove the classes "correct" and "wrong", enable the
//      option buttons and disable #quizNext.
//   3. When an option is clicked: if it is the right answer add "correct" and add 1 to
//      score; otherwise add "wrong" to it and "correct" to the right one. Disable all
//      options and enable #quizNext.
//   4. Next: go to the next question. After the last question, show "You scored X / 3" in
//      #quizScore, show "Quiz complete!" as the question, and change the Next button text
//      to "Restart".
//   5. Restart sets index and score back to 0, clears #quizScore, sets the button text
//      back to "Next" and shows the first question.
//
// Concepts: arrays of objects, forEach with index, functions, classList, disabled
// Bonus (optional): Shuffle the questions every time the quiz restarts.
// =========================================================

const questions = [
  {
    question: "Which keyword creates a variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 2,
  },
  {
    question: "What does document.getElementById() return when the id does not exist?",
    options: ["undefined", "null", "an empty string", "an error"],
    answer: 1,
  },
  {
    question: "Which method adds a class if it is missing and removes it if it is present?",
    options: ["classList.add", "classList.remove", "classList.toggle", "classList.contains"],
    answer: 2,
  },
];

// Write your code below this line

