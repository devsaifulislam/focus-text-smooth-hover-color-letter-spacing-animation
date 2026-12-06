const focusText = document.getElementById("focusText");

focusText.addEventListener("mouseenter", () => {
  focusText.classList.add("active");
});

focusText.addEventListener("mouseleave", () => {
  focusText.classList.remove("active");
});

// Touch support
focusText.addEventListener("touchstart", () => {
  focusText.classList.add("active");
});

focusText.addEventListener("touchend", () => {
  focusText.classList.remove("active");
});
