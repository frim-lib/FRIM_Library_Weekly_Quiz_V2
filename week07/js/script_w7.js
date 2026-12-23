
/* ========================================
   FRIM WEEKLY QUIZ - WEEK 07
   Quiz Interaction
======================================== */

// ========================================
// SOUND EFFECTS
// ========================================

const clickSound = new Audio("../sounds/click.mp3");
const correctSound = new Audio("../sounds/correct.mp3");
const wrongSound = new Audio("../sounds/wrong.mp3");

// ========================================
// BUTTON CLICK SOUND
// ========================================

document.addEventListener("click", event => {
    const clickedButton = event.target.closest("button, a");

    if (!clickedButton) return;

    // Answer options play their own click sound
    if (clickedButton.classList.contains("answer-option")) {
        return;
    }

    clickSound.currentTime = 0;
    clickSound.play().catch(() => {});
});

// ========================================
// CURRENT PAGE
// ========================================

const currentPage = window.location.pathname.split("/").pop();

// ========================================
// WEEK 07 STORAGE KEYS
// ========================================

const timerStartKey = "frimQuizWeek07StartTime";
const answersStorageKey = "frimQuizWeek07Answers";

// ========================================
// PREVENT BROWSER BACK NAVIGATION
// ========================================

history.replaceState(
    { quizPage: true },
    "",
    location.href
);

history.pushState(
    { quizPage: true },
    "",
    location.href
);

window.addEventListener("popstate", function () {

    alert("You cannot go back to the previous question.");

    history.pushState(
        { quizPage: true },
        "",
        location.href
    );

});

// ========================================
// CORRECT ANSWERS - WEEK 07
// ========================================

const correctAnswers = {
    "index.html": "B",
    "q2.html": "C",
    "q3.html": "B"
};

const correctAnswer = correctAnswers[currentPage];

// ========================================
// QUESTION NUMBERS
// ========================================

const questionNumbers = {
    "index.html": "1",
    "q2.html": "2",
    "q3.html": "3"
};

// ========================================
// ANSWER OPTIONS
// ========================================

const answerOptions = document.querySelectorAll(".answer-option");
const submitButton = document.getElementById("submit-button");

// ========================================
// SELECT ANSWER
// ========================================

answerOptions.forEach(option => {

    option.addEventListener("click", () => {

        // Remove previous selection
        answerOptions.forEach(item => {
            item.classList.remove("selected");
        });

        // Select current answer
        option.classList.add("selected");

        // Play click sound
        clickSound.currentTime = 0;
        clickSound.play().catch(() => {});
    });

});

// ========================================
// SUBMIT ANSWER
// ========================================

if (submitButton) {

    submitButton.addEventListener("click", () => {

        const selectedOption =
            document.querySelector(".answer-option.selected");

        // No answer selected
        if (!selectedOption) {
            alert("Please select an answer first.");
            return;
        }

        const selectedAnswer = selectedOption.dataset.answer;

        const questionNumber = questionNumbers[currentPage];

        // Validate question configuration
        if (!questionNumber || !correctAnswer) {
            alert("Question configuration error. Please contact the quiz administrator.");
            return;
        }

        // ========================================
        // SAVE ANSWER
        // ========================================

        let savedAnswers = {};

        try {
            savedAnswers = JSON.parse(
                localStorage.getItem(answersStorageKey) || "{}"
            );
        } catch (error) {
            savedAnswers = {};
        }

        // Prevent answering the same question again
        if (savedAnswers[questionNumber]) {

            answerOptions.forEach(option => {
                option.disabled = true;
            });

            submitButton.disabled = true;

            return;
        }

        savedAnswers[questionNumber] = selectedAnswer;

        localStorage.setItem(
            answersStorageKey,
            JSON.stringify(savedAnswers)
        );

        // Disable options after submission
        answerOptions.forEach(option => {
            option.disabled = true;
        });

        submitButton.disabled = true;

        // ========================================
        // CHECK ANSWER
        // ========================================

        const isCorrect = selectedAnswer === correctAnswer;

        const destination = isCorrect
            ? `correct_q${questionNumber}.html`
            : `wrong_q${questionNumber}.html`;

        const sound = isCorrect ? correctSound : wrongSound;

        sound.currentTime = 0;

        sound.play()
            .catch(() => {})
            .finally(() => {

                setTimeout(() => {
                    window.location.replace(destination);
                }, 500);

            });

    });

}