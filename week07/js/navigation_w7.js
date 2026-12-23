
/* ========================================
   FRIM WEEKLY QUIZ - WEEK 07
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

    const storageKey = "frimQuizWeek07HighestPage";
    const pageKey = "frimQuizWeek07LastPage";

    let highestPage = Number(
        sessionStorage.getItem(storageKey) || 0
    );

    // Get the actual last page reached.
    let lastPage = sessionStorage.getItem(pageKey);

    // Detect attempts to revisit an earlier page.
    if (currentOrder < highestPage) {

        alert("You cannot go back to the previous question.");

        // Redirect to the actual last page,
        // not the first page with the same order.
        if (lastPage && pageOrder[lastPage]) {

            window.location.replace(lastPage);

        }

        return;
    }

    // Update the highest page reached.
    if (currentOrder > highestPage) {

        sessionStorage.setItem(
            storageKey,
            String(currentOrder)
        );

    }

    // Save the exact current page.
    sessionStorage.setItem(
        pageKey,
        currentPage
    );

})();