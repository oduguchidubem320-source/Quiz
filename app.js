function checkAnswer(inputId, correctAnswer) {
  const input = document.getElementById(inputId);
  const userValue = input.value;

  if (input.nextElementSibling && input.nextElementSibling.tagName === "SPAN") {
    input.nextElementSibling.remove();
  }

  const feedback = document.createElement("span");

  if (Number(userValue) === correctAnswer) {
    feedback.textContent = "Correct!";
    feedback.style.color = "green";
  } else {
    feedback.textContent = "Wrong, try again!";
    feedback.style.color = "red";
  }

  input.after(feedback);
}
