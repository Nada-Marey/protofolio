const btn = document.getElementById("modeBtn");

btn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        btn.textContent = "☀️";
    } else {
        btn.textContent = "🌙";
    }
});