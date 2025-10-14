const button = document.querySelector("button");
const body = document.querySelector("body");

button.addEventListener("click", () => {
    const para = document.createElement("p");
    para.textContent = "I'M CLICKED";
    body.appendChild(para);
})