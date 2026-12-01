const box = document.getElementById("box");

box.addEventListener("mouseleave", () => {
  box.style.backgroundColor = "red";
});

box.addEventListener("mouseenter", () => {
  box.style.backgroundColor = "green";
});
