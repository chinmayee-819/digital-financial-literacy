// ================================
// DIGITAL SAFETY CHECKER
// ================================

function checkSafety() {

    const checks = document.querySelectorAll(".safety-check");

    let count = 0;

    checks.forEach(function (check) {

        if (check.checked) {
            count++;
        }

    });

    const result = document.getElementById("safetyResult");

    if (count === 5) {

        result.innerHTML =
            "🌟 Excellent! You follow all the basic digital safety practices.";

    } else if (count >= 3) {

        result.innerHTML =
            "👍 Good! You follow several safe digital banking practices. Keep improving.";

    } else if (count >= 1) {

        result.innerHTML =
            "📚 You are on the right track. Learn more about digital financial safety.";

    } else {

        result.innerHTML =
            "⚠️ Please learn and follow basic digital safety practices.";

    }
}


// ================================
// DIGITAL SAFETY QUIZ
// ================================

// ================================
// DIGITAL SAFETY QUIZ
// ================================

function calculateQuiz() {

    let score = 0;

    const questions = [
        "q1",
        "q2",
        "q3",
        "q4",
        "q5",
        "q6",
        "q7",
        "q8",
        "q9",
        "q10"
    ];

    questions.forEach(function(question) {

        const selected = document.querySelector(
            'input[name="' + question + '"]:checked'
        );

        if (selected && selected.value === "correct") {
            score++;
        }

    });


    const result = document.getElementById("quizResult");

    if (score === 10) {

        result.innerHTML =
            "🎉 Excellent! Your Score: 10 / 10 — You have excellent digital safety awareness.";

    } 
    else if (score >= 8) {

        result.innerHTML =
            "🌟 Very Good! Your Score: " + score +
            " / 10 — You have strong digital financial safety awareness.";

    } 
    else if (score >= 5) {

        result.innerHTML =
            "👍 Good! Your Score: " + score +
            " / 10 — Keep learning about digital financial safety.";

    } 
    else {

        result.innerHTML =
            "📚 Your Score: " + score +
            " / 10 — Please review the safety tips and try the quiz again.";

    }

}
// ================================
// COMMUNITY FEEDBACK
// ================================

document.getElementById("feedbackForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const message = document.getElementById("feedbackMessage");

    message.style.display = "block";

    message.innerHTML =
        "🎉 Thank you, " + name +
        "! Your valuable feedback has been submitted successfully.";

    document.getElementById("feedbackForm").reset();

});