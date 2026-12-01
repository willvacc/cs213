function newFunc() {
  const paragraphs = document.querySelectorAll("p");

  for (const paragraph of paragraphs) {
    paragraph.style.color = "purple";
  }

  document.getElementById("count").textContent = `Number of selected elements: ${paragraphs.length}`;

  const newClass = document.querySelector("#newclass");
  document.getElementById("idText").textContent = newClass.textContent;
}
