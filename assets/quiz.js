/* Shared quiz widget — terminali-ssh teaching workspace */

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".quiz").forEach(quiz => {
    const verifyBtn = quiz.querySelector(".quiz-btn");
    const feedback  = quiz.querySelector(".quiz-feedback");
    const correct   = quiz.dataset.correct;

    if (!verifyBtn || !feedback || !correct) return;

    const resetBtn = document.createElement("button");
    resetBtn.className = "quiz-reset-btn";
    resetBtn.textContent = "Ricomincia";
    resetBtn.style.display = "none";
    verifyBtn.insertAdjacentElement("afterend", resetBtn);

    verifyBtn.addEventListener("click", () => {
      const selected = quiz.querySelector("input[type='radio']:checked");
      if (!selected) {
        feedback.textContent = "Seleziona una risposta prima di continuare.";
        feedback.className = "quiz-feedback wrong";
        feedback.style.display = "block";
        return;
      }
      const isCorrect = selected.value === correct;
      feedback.textContent = isCorrect
        ? "✓ Esatto! " + (quiz.dataset.explain || "")
        : "✗ Non esatto. " + (quiz.dataset.hint || "Riprova.");
      feedback.className = "quiz-feedback " + (isCorrect ? "correct" : "wrong");
      feedback.style.display = "block";
      verifyBtn.style.display = "none";
      resetBtn.style.display = "inline-block";
    });

    resetBtn.addEventListener("click", () => {
      quiz.querySelectorAll("input[type='radio']").forEach(r => { r.checked = false; });
      feedback.style.display = "none";
      feedback.className = "quiz-feedback";
      feedback.textContent = "";
      verifyBtn.style.display = "inline-block";
      resetBtn.style.display = "none";
    });
  });
});
