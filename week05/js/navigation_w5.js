
/* ========================================
   FRIM WEEKLY QUIZ - WEEK 05
   Navigation Protection
======================================== */

(function () {

    const pageOrder = {
        "index.html": 1,
        "correct_q1.html": 2,
        "wrong_q1.html": 2,
        "q2.html": 3,
        "correct_q2.html": 4,
        "wrong_q2.html": 4,
        "q3.html": 5,
        "correct_q3.html": 6,
        "wrong_q3.html": 6,
        "complete.html": 7
    };

    const currentPage = window.location.pathname
        .split("/")
        .pop();

    const currentOrder = pageOrder[currentPage];

    if (!currentOrder) return;

    const storageKey = "frimQuizWeek05HighestPage";

    let highestPage = Number(
        sessionStorage.getItem(storageKey) || 0
    );

    // Detect attempts to revisit an earlier page
    if (currentOrder < highestPage) {

        alert("You cannot go back to the previous question.");

        const destination = Object.keys(pageOrder).find(
            page => pageOrder[page] === highestPage
        );

        if (destination) {
            window.location.replace(destination);
        }

        return;
    }

    // Update the highest page reached
    if (currentOrder > highestPage) {

        sessionStorage.setItem(
            storageKey,
            String(currentOrder)
        );

    }

})();