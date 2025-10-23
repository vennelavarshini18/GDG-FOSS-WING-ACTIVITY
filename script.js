// Wait for the page to load
document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("clickBtn");
  const message = document.getElementById("message");

  button.addEventListener("click", () => {
    message.textContent = "You clicked the button!";
  });
});
